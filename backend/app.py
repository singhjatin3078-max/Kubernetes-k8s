from flask import Flask, jsonify
from flask_cors import CORS

from connections import client, coll

app = Flask(__name__)

CORS(app)


@app.route("/api/health")
def health():

    try:

        client.admin.command("ping")

        return jsonify({
            "status": "success",
            "message": "MongoDB connected successfully"
        })

    except Exception as e:

        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500


@app.route("/api/names")
def get_names():

    names = list(
        coll.find({}, {"_id": 0, "name": 1})
    )

    return jsonify({
        "status": "success",
        "names": names
    })


if __name__ == "__main__":

    app.run(host="0.0.0.0", port=5000, debug=True)