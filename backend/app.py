from flask import Flask, request, jsonify
from scan_id import scan_id

app = Flask(__name__)

@app.route("/api/scan_id", methods=["POST"])
def api_scan_id():
    id_image = request.files.get("id_image")
    live_frame = request.files.get("live_frame")

    if not id_image or not live_frame:
        return jsonify({"status": "error", "reason": "Missing files"}), 400

    id_path = f"uploads/{id_image.filename}"
    live_path = f"uploads/{live_frame.filename}"

    id_image.save(id_path)
    live_frame.save(live_path)

    result = scan_id(id_path, live_path)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
