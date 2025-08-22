"use client";

import { useEffect, useRef, useState } from "react";
import students from "@/data/students.json"; // ✅ import student DB

type Status = "Pending" | "Granted" | "Denied";

interface ScanLog {
  name: string;
  dept: string;
  year: string;
  time: string;
  status: Status;
}

export default function CameraScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("Pending");
  const [scans, setScans] = useState<ScanLog[]>([]);

  // Start camera
  const startCamera = () => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => console.error("Camera error:", err));
  };

  // Fake detection loop (replace with OCR/Face AI later)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().toLocaleTimeString();

      // 👉 pick random student from DB or fail
      const success = Math.random() > 0.3; // 70% chance valid ID
      if (success) {
        const student = students[Math.floor(Math.random() * students.length)];
        setStatus("Granted");
        setScans((prev) => [
          {
            name: student.name,
            dept: student.dept,
            year: student.year,
            time: now,
            status: "Granted"
          },
          ...prev,
        ]);
        new Audio("/success.mp3").play();
      } else {
        setStatus("Denied");
        setScans((prev) => [
          {
            name: "Unknown",
            dept: "-",
            year: "-",
            time: now,
            status: "Denied"
          },
          ...prev,
        ]);
        new Audio("/alarm.mp3").play();
      }
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-6">
      {/* Camera feed */}
      <div className="col-span-2 p-4 border rounded-xl bg-white shadow">
        <h2 className="font-bold text-lg mb-2">📹 Camera Feed</h2>
        <video ref={videoRef} autoPlay className="w-full h-[400px] bg-black rounded-lg" />
        <button
          onClick={startCamera}
          className="mt-3 px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
        >
          Start Camera
        </button>

        {/* Status */}
        <div
          className={`mt-4 text-lg font-bold ${
            status === "Granted"
              ? "text-green-600"
              : status === "Denied"
              ? "text-red-600"
              : "text-gray-600"
          }`}
        >
          {status === "Granted" && "✅ Access Granted - Welcome JSS Student"}
          {status === "Denied" && "🚨 Access Denied - Wear your JSS ID card!"}
          {status === "Pending" && "Waiting for scan..."}
        </div>
      </div>

      {/* Recent scans log */}
      <div className="p-4 border rounded-xl bg-white shadow">
        <h2 className="font-bold text-lg mb-4">📝 Recent Scans</h2>
        <ul className="space-y-3">
          {scans.map((s, idx) => (
            <li key={idx} className="flex flex-col border-b pb-2">
              <span className="font-semibold">{s.name}</span>
              <span className="text-sm text-gray-500">{s.dept} • {s.year}</span>
              <span className={`text-sm ${s.status === "Granted" ? "text-green-600" : "text-red-600"}`}>
                {s.status} @ {s.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
