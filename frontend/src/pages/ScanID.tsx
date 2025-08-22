// src/pages/ScanID.tsx
import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import Tesseract from "tesseract.js";

const ScanID: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  const [idImage, setIdImage] = useState<string | null>(null);
  const [ocrText, setOcrText] = useState("");
  const [ocrLoading, setOcrLoading] = useState(false);
  const [status, setStatus] = useState<"pending" | "approved" | "denied">("pending");
  const [verifying, setVerifying] = useState(false);
  const [history, setHistory] = useState<{ name: string; time: string; result: string }[]>([]);
  const [penalties, setPenalties] = useState<{ name: string; count: number }[]>([]);

  // Load models
  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = process.env.PUBLIC_URL + "/models";
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        ]);
        setLoading(false);
        startVideo();
      } catch (err) {
        console.error("Model loading error:", err);
      }
    };
    loadModels();
  }, []);

  // Start webcam
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: { width: 640, height: 480 } })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => console.error("Camera error:", err));
  };

  // Handle ID Upload + OCR
  const handleIdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const img = URL.createObjectURL(e.target.files[0]);
      setIdImage(img);
      setOcrLoading(true);

      Tesseract.recognize(e.target.files[0], "eng", {
        logger: (m) => console.log(m),
      }).then(({ data: { text } }) => {
        // Cleanup OCR text
        const cleaned = text.replace(/[^a-zA-Z0-9\s]/g, "").trim();
        setOcrText(cleaned);
        setOcrLoading(false);
      });
    }
  };

  // Verify student (OCR + Face Match)
  const verifyStudent = async () => {
    if (!idImage || !videoRef.current) return;
    setStatus("pending");
    setVerifying(true);

    try {
      const idImg = await faceapi.fetchImage(idImage);

      const idDetections = await faceapi
        .detectSingleFace(idImg, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      const liveDetections = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!idDetections || !liveDetections) {
        playSound("denied");
        setStatus("denied");
        await addToHistory("Unknown", "Denied ❌");
        await addPenalty("Unknown");
        setVerifying(false);
        return;
      }

      const distance = faceapi.euclideanDistance(
        idDetections.descriptor,
        liveDetections.descriptor
      );

      if (distance < 0.45) {
        playSound("approved");
        setStatus("approved");
        await addToHistory(ocrText || "Student", "Approved ✅");
      } else {
        playSound("denied");
        setStatus("denied");
        await addToHistory(ocrText || "Unknown", "Denied ❌");
        await addPenalty(ocrText || "Unknown");
      }
    } catch (err) {
      console.error("Verification error:", err);
      setStatus("denied");
    }
    setVerifying(false);
    fetchHistory();
    fetchPenalties();
  };

  // Play sound
  const playSound = (type: "approved" | "denied") => {
    const audio = new Audio(
      type === "approved"
        ? process.env.PUBLIC_URL + "/sounds/approved.mp3"
        : process.env.PUBLIC_URL + "/sounds/denied.mp3"
    );
    audio.play().catch((err) => console.warn("Audio play error:", err));
  };

  // ✅ Save logs to backend
  const addToHistory = async (name: string, result: string) => {
    const time = new Date().toLocaleTimeString();
    try {
      await fetch("http://localhost:5000/api/scans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, result, time }),
      });
    } catch (err) {
      console.error("Error saving history:", err);
    }
  };

  // ✅ Fetch scan history from backend
  const fetchHistory = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/scans");
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error("Error fetching history:", err);
    }
  };

  // ✅ Add penalty to backend
  const addPenalty = async (name: string) => {
    try {
      await fetch("http://localhost:5000/api/penalties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
    } catch (err) {
      console.error("Error saving penalty:", err);
    }
  };

  // ✅ Fetch penalties from backend
  const fetchPenalties = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/penalties");
      const data = await res.json();
      setPenalties(data);
    } catch (err) {
      console.error("Error fetching penalties:", err);
    }
  };

  // ✅ Call on page load
  useEffect(() => {
    fetchHistory();
    fetchPenalties();
  }, []);

  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-4">Face & ID Card Verification</h1>

      {loading ? (
        <p>Loading face models...</p>
      ) : (
        <>
          {/* Webcam */}
          <video
            ref={videoRef}
            autoPlay
            muted
            width="400"
            height="300"
            className="rounded shadow border"
          />

          {/* Upload ID */}
          <input type="file" accept="image/*" onChange={handleIdUpload} className="mt-4" />
          {idImage && <img src={idImage} alt="ID" className="w-64 mt-2 rounded shadow border" />}

          {/* OCR Result */}
          {ocrLoading ? (
            <p className="text-sm mt-2">Extracting text from ID...</p>
          ) : (
            ocrText && (
              <div className="mt-2 p-2 border rounded bg-gray-100 w-64 text-sm">
                <p className="font-semibold">OCR Result:</p>
                <pre className="whitespace-pre-wrap">{ocrText}</pre>
              </div>
            )
          )}

          {/* Verify Button */}
          <button
            onClick={verifyStudent}
            disabled={verifying}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600 disabled:opacity-50"
          >
            {verifying ? "Verifying..." : "Verify Now"}
          </button>

          {/* Status */}
          {status !== "pending" && (
            <p
              className={`mt-3 font-bold ${
                status === "approved" ? "text-green-600" : "text-red-600"
              }`}
            >
              {status === "approved" ? "Access Granted ✅" : "Access Denied ❌"}
            </p>
          )}

          {/* History */}
          <div className="mt-6 w-80">
            <h2 className="font-semibold mb-2">Recent Scans</h2>
            <ul className="text-sm bg-gray-50 p-2 rounded shadow max-h-40 overflow-y-auto">
              {history.length === 0 ? (
                <p className="text-gray-500 text-sm">No scans yet</p>
              ) : (
                history.map((h, i) => (
                  <li key={i} className="border-b py-1">
                    {h.time} - {h.name} - {h.result}
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Penalty Table */}
          <div className="mt-6 w-80">
            <h2 className="font-semibold mb-2">Penalty Records</h2>
            <table className="w-full text-sm bg-red-50 p-2 rounded shadow">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-1">Name</th>
                  <th className="text-left p-1">Penalties</th>
                </tr>
              </thead>
              <tbody>
                {penalties.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="text-center text-gray-500 p-2">
                      No penalties yet
                    </td>
                  </tr>
                ) : (
                  penalties.map((p, i) => (
                    <tr key={i} className="border-b">
                      <td className="p-1">{p.name}</td>
                      <td className="p-1 text-red-600 font-medium">{p.count}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ScanID;
