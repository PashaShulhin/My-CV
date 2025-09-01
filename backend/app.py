from flask import Flask, request, jsonify, Response
from flask_cors import CORS
import json

app = Flask(__name__)
CORS(app)  

# ✅ GET 
@app.route("/api/hello", methods=["GET"])
def hello():
    data = {"message": "Hi from Flask-backend!"}
    return Response(json.dumps(data, ensure_ascii=False), mimetype='application/json')


# ✅ POST 
@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json()
    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    print(f"Received a message from {name} ({email}): {message}")

    return jsonify({"success": True, "message": "Thank you!"})


if __name__ == "__main__":
    app.run(port=5000, debug=True)
