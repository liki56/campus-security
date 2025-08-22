import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { Button } from "../components/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/dailog";
import { Download, ListChecks, CheckCircle, XCircle, Percent } from "lucide-react"; // ⬅️ icons

interface ScanRecord {
  id: number;
  student: string;
  roll: string;
  scanTime: string;
  location: string;
  status: "Success" | "Failed";
  confidence: number;
}

const History = () => {
  const [selectedRecord, setSelectedRecord] = useState<ScanRecord | null>(null);
  const [filter, setFilter] = useState<"All" | "Success" | "Failed">("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"time" | "confidence">("time");

  // Dummy Data
  const scans: ScanRecord[] = [
    { id: 1, student: "John Smith", roll: "2021CS001", scanTime: "2024-01-15 09:30:15", location: "Main Gate", status: "Success", confidence: 95 },
    { id: 2, student: "Sarah Johnson", roll: "2021EC002", scanTime: "2024-01-15 09:28:42", location: "Main Gate", status: "Success", confidence: 92 },
    { id: 3, student: "Unknown", roll: "N/A", scanTime: "2024-01-15 09:25:30", location: "Main Gate", status: "Failed", confidence: 45 },
    { id: 4, student: "Mike Chen", roll: "2022ME003", scanTime: "2024-01-15 09:20:18", location: "Side Gate", status: "Success", confidence: 88 },
    { id: 5, student: "Priya Sharma", roll: "2023IT005", scanTime: "2024-01-15 09:15:45", location: "Library", status: "Success", confidence: 91 },
  ];

  const totalScans = scans.length;
  const successScans = scans.filter(s => s.status === "Success").length;
  const failedScans = scans.filter(s => s.status === "Failed").length;
  const successRate = Math.round((successScans / totalScans) * 100);

  // Apply filter + search + sorting
  const filteredScans = scans
    .filter(s => (filter === "All" ? true : s.status === filter))
    .filter(s =>
      s.student.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "confidence") return b.confidence - a.confidence;
      return new Date(b.scanTime).getTime() - new Date(a.scanTime).getTime();
    });

  // Export to CSV
  const exportToCSV = () => {
    const csvRows = [
      ["Student", "Roll Number", "Scan Time", "Location", "Status", "Confidence"],
      ...filteredScans.map(s => [
        s.student,
        s.roll,
        s.scanTime,
        s.location,
        s.status,
        s.confidence + "%"
      ])
    ];
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(r => r.join(",")).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "verification_history.csv";
    link.click();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header: Title + Subtitle (left), Export Button (right) */}
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Verification Dashboard</h1>
          <p className="text-gray-600">Overview of today's student verification scans</p>
        </div>
        <Button onClick={exportToCSV} className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700">
          <Download size={18} /> Export Data
        </Button>
      </div>

      {/* Summary Cards with Icons */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card onClick={() => setFilter("All")} className="cursor-pointer hover:shadow-lg transition bg-blue-50">
          <CardHeader className="flex items-center gap-2">
            <ListChecks className="text-blue-700" />
            <CardTitle className="text-blue-800">Today's Scans</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-blue-900">{totalScans}</CardContent>
        </Card>

        <Card onClick={() => setFilter("Success")} className="cursor-pointer hover:shadow-lg transition bg-green-50">
          <CardHeader className="flex items-center gap-2">
            <CheckCircle className="text-green-700" />
            <CardTitle className="text-green-800">Successful Scans</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-green-700">{successScans}</CardContent>
        </Card>

        <Card onClick={() => setFilter("Failed")} className="cursor-pointer hover:shadow-lg transition bg-red-50">
          <CardHeader className="flex items-center gap-2">
            <XCircle className="text-red-700" />
            <CardTitle className="text-red-800">Failed Scans</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-red-700">{failedScans}</CardContent>
        </Card>

        <Card className="bg-yellow-50 hover:shadow-lg transition">
          <CardHeader className="flex items-center gap-2">
            <Percent className="text-yellow-700" />
            <CardTitle className="text-yellow-800">Success Rate</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-yellow-700">{successRate}%</CardContent>
        </Card>
      </div>

      {/* Search + Sort Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        <input
          type="text"
          placeholder="Search by student or roll..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-1/3"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "time" | "confidence")}
          className="border rounded-lg px-3 py-2"
        >
          <option value="time">Sort by Time</option>
          <option value="confidence">Sort by Confidence</option>
        </select>
      </div>

      {/* Verification History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-800">
            Verification History {filter !== "All" && `(Showing ${filter} Only)`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full border border-gray-200 text-left text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-3">Student</th>
                <th className="p-3">Roll Number</th>
                <th className="p-3">Scan Time</th>
                <th className="p-3">Location</th>
                <th className="p-3">Status</th>
                <th className="p-3">Confidence</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredScans.map((scan, idx) => (
                <tr
                  key={scan.id}
                  className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} ${
                    scan.status === "Failed" ? "bg-red-50" : ""
                  }`}
                >
                  <td className="p-3">{scan.student}</td>
                  <td className="p-3">{scan.roll}</td>
                  <td className="p-3">{scan.scanTime}</td>
                  <td className="p-3">{scan.location}</td>
                  <td className="p-3">
                    <span className={scan.status === "Success" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                      {scan.status}
                    </span>
                  </td>
                  <td className="p-3">{scan.confidence}%</td>
                  <td className="p-3">
                    <Button onClick={() => setSelectedRecord(scan)}>View Details</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Modal */}
      <Dialog open={!!selectedRecord} onOpenChange={() => setSelectedRecord(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan Details</DialogTitle>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-2">
              <p><b>Student:</b> {selectedRecord.student}</p>
              <p><b>Roll Number:</b> {selectedRecord.roll}</p>
              <p><b>Scan Time:</b> {selectedRecord.scanTime}</p>
              <p><b>Location:</b> {selectedRecord.location}</p>
              <p>
                <b>Status:</b>{" "}
                <span className={selectedRecord.status === "Success" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                  {selectedRecord.status}
                </span>
              </p>
              <p><b>Confidence:</b> {selectedRecord.confidence}%</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default History;
