
import base64
import time

import docker
from flask import Flask, jsonify, request

app = Flask(__name__)

# Maximum request size: 64 KB
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024

# Connect to the host Docker daemon
docker_client = docker.from_env()

# Python execution settings
PYTHON_IMAGE = "python:3.12-slim"
EXECUTION_TIMEOUT = 5
MAX_CODE_SIZE = 50 * 1024


@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({
        "success": True,
        "message": "Execution service is running"
    }), 200


@app.route("/docker-health", methods=["GET"])
def docker_health():
    try:
        docker_client.ping()

        return jsonify({
            "success": True,
            "message": "Docker daemon connection successful"
        }), 200

    except docker.errors.DockerException:
        return jsonify({
            "success": False,
            "message": "Unable to connect to Docker daemon"
        }), 503


def run_python(code , input_data = ""):
    container = None
    encoded_input = base64.b64encode(
        input_data.encode("utf-8")
        ).decode("utf-8")
    try:
        # Create a new, restricted container for this execution
        container = docker_client.containers.run(
            image=PYTHON_IMAGE,

            # Pass code directly as an argument, without a shell
            command=[
                "sh",
                "-c",
                'printf "%s" "$1" | base64 -d | python -c "$2"',
                "runner",
                encoded_input,
                code
            ],

            detach=True,
            auto_remove=False,

            # Resource and security restrictions
            network_disabled=True,
            mem_limit="128m",
            memswap_limit="128m",
            nano_cpus=500_000_000,
            pids_limit=64,
            read_only=True,
            user="65534:65534",
            working_dir="/tmp",
            tmpfs={
                "/tmp": "rw,noexec,nosuid,size=16m,mode=1777"
            },
            cap_drop=["ALL"],
            security_opt=["no-new-privileges:true"],

            environment={
                "PYTHONDONTWRITEBYTECODE": "1",
                "PYTHONUNBUFFERED": "1"
            },

            labels={
                "app": "agentic-teaching-assistant"
            }
        )

        # Monitor execution and enforce the time limit
        deadline = time.monotonic() + EXECUTION_TIMEOUT
        timed_out = False

        while True:
            container.reload()

            if container.status != "running":
                break

            if time.monotonic() >= deadline:
                timed_out = True
                container.kill()
                container.wait()
                break

            time.sleep(0.1)

        # Collect standard output and standard error separately
        stdout = container.logs(
            stdout=True,
            stderr=False
        ).decode("utf-8", errors="replace")

        stderr = container.logs(
            stdout=False,
            stderr=True
        ).decode("utf-8", errors="replace")

        exit_code = container.wait()["StatusCode"]

        if timed_out:
            return {
                "success": False,
                "status": "time_limit_exceeded",
                "output": stdout,
                "error": "Execution exceeded the 5-second time limit.",
                "exitCode": exit_code
            }

        return {
            "success": exit_code == 0,
            "status": "success" if exit_code == 0 else "runtime_error",
            "output": stdout,
            "error": stderr,
            "exitCode": exit_code
        }

    finally:
        # Always remove the temporary container
        if container is not None:
            try:
                container.remove(force=True)
            except docker.errors.DockerException:
                app.logger.exception("Failed to remove execution container")


@app.route("/execute", methods=["POST"])
def execute_code():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "Request body must be valid JSON."
        }), 400

    language = data.get("language")
    code = data.get("code")
    input_data = data.get("input", "")

    # Validate code
    if not isinstance(code, str) or not code.strip():
        return jsonify({
            "success": False,
            "message": "Code must be a non-empty string."
        }), 400

    if len(code.encode("utf-8")) > MAX_CODE_SIZE:
        return jsonify({
            "success": False,
            "message": "Code exceeds the 50 KB limit."
        }), 413

    # Validate input
    if not isinstance(input_data, str):
        return jsonify({
            "success": False,
            "message": "Input must be a string."
        }), 400

    try:
        if language == "python":
            result = run_python(code, input_data)

        elif language in ("cpp", "c++"):
            result = run_cpp(code, input_data)

        else:
            return jsonify({
                "success": False,
                "message": "Unsupported programming language."
            }), 400

        return jsonify(result), 200

    except docker.errors.ImageNotFound:
        return jsonify({
            "success": False,
            "message": "Execution image not found. Please check the Docker image."
        }), 500

    except docker.errors.DockerException:
        app.logger.exception("Docker execution failed")

        return jsonify({
            "success": False,
            "message": "Docker execution failed."
        }), 503

def run_cpp(code , input_data = ""):
    container = None

    # Convert source code into Base64 to safely pass it to the container.
    encoded_code = base64.b64encode(
        code.encode("utf-8")
    ).decode("utf-8")

    encoded_input = base64.b64encode(
        input_data.encode("utf-8")
    ).decode("utf-8")

    try:
        container = docker_client.containers.run(
            image="gcc:14",

            command=[
                "sh",
                "-c",
                (
                    "printf '%s' \"$1\" | base64 -d > /tmp/main.cpp && "
                    "g++ -std=c++17 -O2 /tmp/main.cpp -o /tmp/main "
                    "2>/tmp/compiler.log || "
                    "{ cat /tmp/compiler.log >&2; "
                    "echo '__COMPILE_FAILED__'; exit 86; }; "
                    "printf '%s' \"$2\" | base64 -d | /tmp/main"
                ),
                "runner",
                encoded_code,
                encoded_input
            ],

            detach=True,
            auto_remove=False,

            # Security restrictions
            network_disabled=True,
            read_only=True,
            user="65534:65534",
            cap_drop=["ALL"],
            security_opt=["no-new-privileges:true"],

            # Resource restrictions
            mem_limit="128m",
            memswap_limit="128m",
            nano_cpus=500_000_000,
            pids_limit=64,

            working_dir="/tmp",
            tmpfs={
                "/tmp":"rw,exec,nosuid,size=16m,mode=1777"
            },

            environment={
                "PYTHONDONTWRITEBYTECODE": "1"
            },

            labels={
                "app": "agentic-execution-service"
            }
        )

        # Monitor execution and enforce the 5-second limit.
        deadline = time.monotonic() + 5
        timed_out = False

        while time.monotonic() < deadline:
            container.reload()

            if container.status != "running":
                break

            time.sleep(0.1)

        else:
            timed_out = True
            container.kill()
            container.wait()

        stdout = container.logs(
            stdout=True,
            stderr=False
        ).decode("utf-8", errors="replace")

        stderr = container.logs(
            stdout=False,
            stderr=True
        ).decode("utf-8", errors="replace")

        exit_code = container.wait()["StatusCode"]

        if timed_out:
            return {
                "success": False,
                "status": "time_limit_exceeded",
                "output": stdout,
                "error": "Execution exceeded the 5-second time limit.",
                "exitCode": exit_code
            }

        if "__COMPILE_FAILED__" in stdout:
            return {
                "success": False,
                "status": "compile_error",
                "output": "",
                "error": stderr,
                "exitCode": exit_code
            }

        if exit_code != 0:
            return {
                "success": False,
                "status": "runtime_error",
                "output": stdout,
                "error": stderr,
                "exitCode": exit_code
            }

        return {
            "success": True,
            "status": "success",
            "output": stdout,
            "error": stderr,
            "exitCode": exit_code
        }

    finally:
        if container:
            try:
                container.remove(force=True)
            except docker.errors.DockerException:
                app.logger.exception("Failed to remove C++ container")


