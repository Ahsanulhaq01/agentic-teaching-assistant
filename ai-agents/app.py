import json

from dotenv import load_dotenv  # type: ignore
from flask import Flask, jsonify, request  # type: ignore
from flask_cors import CORS  # type: ignore

from services.gemini_service import generate_response
from services.prompts import (
    CHAT_PROMPT,
    EXPLAIN_PROMPT,
    FEEDBACK_PROMPT,
    HINT_PROMPT,
    STEPS_PROMPT,
)

load_dotenv()

app = Flask(__name__)

CORS(app)


@app.route("/explain", methods=["POST"])
def explain():
    try:
        data = request.get_json(silent=True, force=True) or {}
        concept = data.get("concept")
        topic = data.get("topic")

        if not concept or not topic:
            missing = [field for field in ("concept", "topic") if not data.get(field)]
            return jsonify(
                {"error": f"missing required field(s) : {', '.join(missing)}"}
            ), 400

        prompt = EXPLAIN_PROMPT.format(topic=topic, concept=concept)
        explanation = generate_response(prompt)

        return jsonify({"explanation": explanation})
    except Exception as error:
        print(
            f"[debug] /explain failed : {type(error).__name__} : {error} ", flush=True
        )
        return jsonify(
            {
                "error": "something went wrong while preparing explanation. Please try again. "
            }
        ), 500


@app.route("/hint", methods=["POST"])
def hint():
    try:
        data = request.get_json(silent=True, force=True) or {}

        problem = data.get("problem")
        student_code = data.get("student_code")
        if not problem or not student_code:
            missing = [
                field for field in ("problem", "student_code") if not data.get(field)
            ]
            return jsonify(
                {"error": f"Missing required Field(s) : {', '.join(missing)}"}
            ), 400

        prompt = HINT_PROMPT.format(problem=problem, student_code=student_code)
        hint_response = generate_response(prompt)
        return jsonify({"hint": hint_response})
    except Exception as error:
        print(f"[debug] /hint failed : {type(error).__name__} : {error}", flush=True)
        return jsonify(
            {"error": "something went wrong while preparing that hint please try again"}
        ), 500


@app.route("/feedback", methods=["POST"])
def feedback():
    try:
        data = request.get_json(silent=True, force=True) or {}

        code = data.get("code")
        problem = data.get("problem")

        if not code or not problem:
            missing = [field for field in ("code", "problem") if not data.get(field)]
            return jsonify(
                {"error": f"Missing required field(s) : {', '.join(missing)}"}
            ), 400

        prompt = FEEDBACK_PROMPT.format(code=code, problem=problem)

        feedback_response = generate_response(prompt)
        return jsonify({"feedback": feedback_response})
    except Exception as error:
        print(
            f"[debug] /feedback failed : {type(error).__name__} : {error}", flush=True
        )
        return jsonify(
            {
                "error": "something went wrong while preparaing that feedback. Please try again"
            }
        ), 500


@app.route("/steps", methods=["POST"])
def steps():
    try:
        data = request.get_json(silent=True, force=True) or {}
        problem = data.get("problem")

        if not problem:
            return jsonify(
                {"error": "Missing required field(s): problem_description"}
            ), 400

        prompt = STEPS_PROMPT.format(data=data, problem=problem)
        step_response = generate_response(prompt)
        return jsonify({"steps": step_response})
    except Exception as error:
        print(f"[debug] /steps failed: {type(error).__name__} : {error}", flush=True)
        return jsonify(
            {
                "error": "something went wrong while preparaing those steps. Please try again"
            }
        ), 500


OFF_TOPIC_REPLY = (
    "I can only help with the Programming and DSA parts of this course, so I will have to "
    "leave that one alone. Pick a topic or a problem you are working on — for example a loop "
    "that misbehaves or a recursion you cannot close — and ask me about that instead."
)


@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True) or {}

        message = data.get("message")
        history = data.get("history", [])

        if not message:
            return jsonify({"error": "Missing required field: message"}), 400

        if not isinstance(message, str) or not isinstance(history, list):
            return jsonify(
                {"error": "message must be a string and history must be a list"}
            ), 400

        recent_history = history[-10:]

        prompt = CHAT_PROMPT.format(
            history=json.dumps(recent_history, ensure_ascii=False),
            message=message,
        )

        ai_response = generate_response(prompt)

        result = json.loads(ai_response)

        if (
            not isinstance(result, dict)
            or not isinstance(result.get("onTopic"), bool)
            or not isinstance(result.get("reply"), str)
        ):
            raise ValueError("Invalid response format from Gemini")

        return jsonify(
            {
                "reply": result["reply"],
                "onTopic": result["onTopic"],
            }
        )

    except Exception as error:
        print(
            f"[debug] /chat failed: {type(error).__name__}: {error}",
            flush=True,
        )

        return jsonify(
            {
                "error": "Something went wrong while preparing the reply. Please try again."
            }
        ), 500


@app.route("/")
def home():
    return {"status": "AI Agent running"}


if __name__ == "__main__":
    app.run(port=8000)
