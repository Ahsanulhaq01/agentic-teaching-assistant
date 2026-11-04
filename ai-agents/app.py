from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)

CORS(app)


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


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
        # mock text until the AI call is wired in by a later module

        explanation = (
            f'"{concept}" sits under the topic "{topic}". '
            f"Start by stating in one sentence what {concept} takes in and what it produces, "
            f"then work through one small example by hand before writing any code. "
            f"(Mock explanation: no model call yet.)"
        )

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

        # A nudge only — never the finished solution. Deliberately no code here.
        hint_text = (
            f'For "{problem}", do not write the whole function yet. First name the smallest input '
            f"you can answer by hand, then describe out loud what changes as you move from that case "
            f"to a larger one: if the answer depends on the previous case, you are looking for a loop; "
            f"if it depends on a smaller version of the same problem, you are looking for recursion. "
            f"Check that one case against your result before adding more. "
            f"(Mock hint — no model call yet, and no solution given.)"
        )

        return jsonify({"hint": hint_text})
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
        # Constructive and specific in shape, generic in content: no model call yet, and the
        # student's code is not echoed back.
        feedback_text = (
            f'Good start on "{problem}". Your submission is a single attempt, so read it back and '
            f"ask three things: does it handle the smallest input, does it handle an input at the "
            f"edge (empty, one element, or a negative value), and does it return a value rather than "
            f"only printing one? Name the case that worries you most and run just that case in your "
            f"head before changing any code. "
            f"(Mock feedback — no model call yet, so it is not specific to your submission.)"
        )

        return jsonify({"feedback": feedback_text})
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
        step_list = [
            f'Restate "{problem}" in your own words: what do you get as input, and exactly what must '
            f"you produce as output?",
            "Work the smallest possible case by hand and write down the answer before touching the keyboard.",
            "Decide what changes when the input grows by one, and name the value you would keep track "
            "of while you go (a total, a best-so-far, an index, a visited set).",
            "Turn that hand method into code for the small case first, check it, then test the edges: "
            "empty input, one element, and a negative or repeated value.",
        ]

        return jsonify({"steps": step_list})
    except Exception as error:
        print(f"[debug] /steps failed: {type(error).__name__} : {error}", flush=True)
        return jsonify(
            {
                "error": "something went wrong while preparaing those steps. Please try again"
            }
        ), 500


CS_KEYWORDS = (
    "algorithm",
    "array",
    "async",
    "binary",
    "big-o",
    "bug",
    "class",
    "complexity",
    "data structure",
    "debug",
    "function",
    "graph",
    "hash",
    "index",
    "list",
    "loop",
    "object",
    "queue",
    "recurs",
    "search",
    "sort",
    "stack",
    "string",
    "time complexity",
    "space complexity",
    "tree",
    "variable",
    "javascript",
    "python",
    "code",
    "program",
    "memory",
    "runtime",
    "test case",
    "base case",
    "vowel",
    "fib",
)

OFF_TOPIC_REPLY = (
    "I can only help with the Programming and DSA parts of this course, so I will have to "
    "leave that one alone. Pick a topic or a problem you are working on — for example a loop "
    "that misbehaves or a recursion you cannot close — and ask me about that instead."
)


@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True, force=True) or {}
        message = data.get("message")
        history = data.get("history", [])

        if not message:
            return jsonify({"error": "Missing required field(s): message"}), 400

        if not isinstance(message, str) or not isinstance(history, list):
            return jsonify(
                {"error": "message must be string and history must by list"}
            ), 400
        lowered = message.lower()

        is_cs = any(word in lowered for word in CS_KEYWORDS)
        if not is_cs:
            return jsonify({"reply": OFF_TOPIC_REPLY, "onTopic": False})
        turns = len(history)

        reply = (
            f"That is in scope. You have {turns} earlier message(s) in this conversation, and the "
            f"mock reply stays inside Programming and DSA: describe the exact input you tried and "
            f"what came back, then ask for a hint or the steps so you keep the thinking yourself. "
            f"(Mock reply — no model call yet.)"
        )
        return jsonify({"reply": reply, "onTopic": True})
    except Exception as error:
        print(f"[debug] /chat failed : {type(error).__name__}: {error}", flush=True)
        return jsonify(
            {
                "error": "something went wrong while preparing the reply. Please try again"
            }
        ), 500


@app.route("/")
def home():
    return {"status": "AI Agent running"}


if __name__ == "__main__":
    app.run(port=8000)
