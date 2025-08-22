// src/pages/Settings.tsx
import { useState } from "react";

export default function Settings() {
  // Security Config
  const [confidence, setConfidence] = useState("85");
  const [maxRetries, setMaxRetries] = useState("3");
  const [requireFace, setRequireFace] = useState(true);
  const [antiSpoofing, setAntiSpoofing] = useState(true);
  const [crossCollege, setCrossCollege] = useState(true);
  const [realTimeLogging, setRealTimeLogging] = useState(true);

  // Camera
  const [resolution, setResolution] = useState("1920x1080 (Full HD)");
  const [detectionModel, setDetectionModel] = useState("YOLOv8 (Recommended)");
  const [autoCapture, setAutoCapture] = useState(true);
  const [motionDetection, setMotionDetection] = useState(true);

  // Audio & Notifications
  const [voiceFeedback, setVoiceFeedback] = useState(true);
  const [successSound, setSuccessSound] = useState(true);
  const [errorAlerts, setErrorAlerts] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);

  // Database
  const [logRetention, setLogRetention] = useState("90");

  const handleSave = () => {
    const settings = {
      security: { confidence, maxRetries, requireFace, antiSpoofing, crossCollege, realTimeLogging },
      camera: { resolution, detectionModel, autoCapture, motionDetection },
      audio: { voiceFeedback, successSound, errorAlerts, emailNotifications },
      database: { logRetention },
    };
    console.log("Saved settings:", settings);
    alert("Settings saved successfully!");
  };

  const handleReset = () => {
    if (window.confirm("Reset all settings to factory defaults?")) {
      setConfidence("85");
      setMaxRetries("3");
      setRequireFace(true);
      setAntiSpoofing(true);
      setCrossCollege(true);
      setRealTimeLogging(true);
      setResolution("1920x1080 (Full HD)");
      setDetectionModel("YOLOv8 (Recommended)");
      setAutoCapture(true);
      setMotionDetection(true);
      setVoiceFeedback(true);
      setSuccessSound(true);
      setErrorAlerts(true);
      setEmailNotifications(false);
      setLogRetention("90");
    }
  };

  const handleClearLogs = () => {
    if (window.confirm("Clear all verification logs permanently?")) {
      console.log("All logs cleared.");
      alert("Logs cleared successfully!");
    }
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">System Settings</h1>
      <p className="text-sm text-gray-500">
        Configure security parameters and system preferences
      </p>

      {/* Security Configuration */}
      <Section title="Security Configuration">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <InputField
            label="Face Match Confidence Threshold"
            value={confidence}
            onChange={setConfidence}
            type="number"
            hint="AI will mark matches as valid if confidence is equal to or above this threshold"
          />
          <InputField
            label="Maximum Retry Attempts"
            value={maxRetries}
            onChange={setMaxRetries}
            type="number"
            hint="Number of failed attempts before access is locked"
          />
        </div>
        <h3 className="font-semibold mb-2">Security Policies</h3>
        <ToggleRow label="Require Face Verification" desc="Mandatory face matching for ID scans" value={requireFace} setValue={setRequireFace} />
        <ToggleRow label="Anti-Spoofing Detection" desc="Detect and reject photos/videos as spoofing attempts" value={antiSpoofing} setValue={setAntiSpoofing} />
        <ToggleRow label="Cross-College Verification" desc="Verify ID cards belonging to affiliated institutions" value={crossCollege} setValue={setCrossCollege} />
        <ToggleRow label="Real-Time Logging" desc="Log all verification attempts in real-time" value={realTimeLogging} setValue={setRealTimeLogging} />
      </Section>

      {/* Camera */}
      <Section title="Camera & Detection Settings">
        <SelectField
          label="Camera Resolution"
          value={resolution}
          onChange={setResolution}
          options={["1280x720 (HD)", "1920x1080 (Full HD)", "3840x2160 (4K)"]}
        />
        <SelectField
          label="AI Detection Model"
          value={detectionModel}
          onChange={setDetectionModel}
          options={["YOLOv8 (Recommended)", "YOLOv7", "MobileNet", "Custom"]}
        />
        <ToggleRow label="Auto-Capture Mode" desc="Automatically capture when ID card is detected" value={autoCapture} setValue={setAutoCapture} />
        <ToggleRow label="Motion Detection" desc="Detect movements before live person verification" value={motionDetection} setValue={setMotionDetection} />
      </Section>

      {/* Audio */}
      <Section title="Audio & Notifications">
        <ToggleRow label="Voice Feedback" desc="Enable spoken confirmation messages" value={voiceFeedback} setValue={setVoiceFeedback} />
        <ToggleRow label="Success Sound" desc="Play audio on successful verification" value={successSound} setValue={setSuccessSound} />
        <ToggleRow label="Error Alerts" desc="Play warning sounds for failed attempts" value={errorAlerts} setValue={setErrorAlerts} />
        <ToggleRow label="Email Notifications" desc="Send security alerts to admin emails" value={emailNotifications} setValue={setEmailNotifications} />
      </Section>

      {/* Database */}
      <Section title="Database Management">
        <div className="flex space-x-4 mb-4">
          <button className="border rounded-md px-4 py-2 hover:bg-gray-100">📤 Import Student Data</button>
          <button className="border rounded-md px-4 py-2 hover:bg-gray-100">📥 Export All Data</button>
        </div>
        <InputField
          label="Log Retention Period (days)"
          value={logRetention}
          onChange={setLogRetention}
          type="number"
          hint="Number of days to keep verification logs"
        />
      </Section>

      {/* Danger Zone */}
      <Section title="Danger Zone" danger>
      <div className="flex space-x-4">
      <button onClick={handleReset} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 w-full md:w-auto">
            Reset All Settings
          </button>
          <button onClick={handleClearLogs} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 w-full md:w-auto">
            Clear All Logs
          </button>
        </div>
      </Section>

      {/* Save */}
      <div className="flex justify-end space-x-4">
        <button className="px-4 py-2 rounded-md border">Cancel</button>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Save Changes</button>
      </div>
    </div>
  );
}

// ----------------- Reusable Components -----------------
function Section({ title, children, danger = false }: any) {
  return (
    <div className={`p-6 rounded-xl shadow ${danger ? "border border-red-400 bg-red-50" : "bg-white"}`}>
      <h2 className={`text-lg font-semibold ${danger ? "text-red-600" : ""}`}>{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function ToggleRow({ label, desc, value, setValue }: any) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <label className="block text-sm font-medium">{label}</label>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
      <input
        type="checkbox"
        checked={value}
        onChange={() => setValue(!value)}
        className="w-5 h-5 accent-blue-600"
      />
    </div>
  );
}

function InputField({ label, value, onChange, type = "text", hint }: any) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full md:w-60 border rounded-md px-3 py-2"
      />
      {hint && <p className="text-xs text-gray-500 mt-1">{hint}</p>}
    </div>
  );
}

function SelectField({ label, value, onChange, options }: any) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full md:w-60 border rounded-md px-3 py-2"
      >
        {options.map((opt: string) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
