import { useState } from "react";

// Define Student type
interface Student {
  id: number;
  name: string;
  email: string;
  roll: string;
  branch: string;
  semester: string;
  contact: string;
  status: "active" | "inactive";
  lastSeen: string;
  gpa: string;
  attendance: string;
  subjects: string[];
  address: string;
}

const randomNames = [
  "Alex Turner", "Emily Davis", "Chris Evans", "Sophia Lee",
  "Daniel Kim", "Olivia Brown", "Liam Johnson", "Ava Martinez",
  "Ethan Wilson", "Mia Anderson", "Noah White", "Emma Thompson",
  "James Hall", "Isabella Garcia", "Benjamin Clark", "Charlotte Adams",
  "Lucas Rodriguez", "Amelia Lewis", "Mason Walker", "Harper Young"
];

const studentsData: Student[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@college.edu",
    roll: "2021CS001",
    branch: "Computer Science",
    semester: "6th",
    contact: "+91 9876543210",
    status: "active",
    lastSeen: "2024-01-15",
    gpa: "8.5",
    attendance: "92%",
    subjects: ["AI", "ML", "DBMS", "OS"],
    address: "Bangalore, India",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah.j@college.edu",
    roll: "2021EC002",
    branch: "Electronics",
    semester: "6th",
    contact: "+91 9876543211",
    status: "active",
    lastSeen: "2024-01-14",
    gpa: "8.2",
    attendance: "89%",
    subjects: ["VLSI", "Digital Systems", "Signal Processing"],
    address: "Hyderabad, India",
  },
  {
    id: 3,
    name: "Mike Chen",
    email: "mike.chen@college.edu",
    roll: "2022ME003",
    branch: "Mechanical",
    semester: "4th",
    contact: "+91 9876543212",
    status: "inactive",
    lastSeen: "2024-01-10",
    gpa: "7.6",
    attendance: "75%",
    subjects: ["Thermodynamics", "Fluid Mechanics"],
    address: "Chennai, India",
  },

  // Generate 20 more dummy students with random names
  ...Array.from({ length: 20 }, (_, i) => {
    const status: "active" | "inactive" = i % 2 === 0 ? "active" : "inactive";
    return {
      id: i + 4,
      name: randomNames[i % randomNames.length],
      email: `student${i + 4}@college.edu`,
      roll: `2022XX${i + 4}`,
      branch: ["Computer Science", "Electronics", "Mechanical"][i % 3],
      semester: `${(i % 6) + 1}th`,
      contact: `+91 98765432${i + 20}`,
      status,
      lastSeen: `2024-01-${(i % 28) + 1}`,
      gpa: (6 + Math.random() * 3).toFixed(2),
      attendance: `${70 + Math.floor(Math.random() * 30)}%`,
      subjects: ["Subject A", "Subject B", "Subject C"],
      address: "India",
    };
  }),
];

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(studentsData);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // filters
  const [branchFilter, setBranchFilter] = useState("All Branches");
  const [semesterFilter, setSemesterFilter] = useState("All Semesters");
  const [searchTerm, setSearchTerm] = useState("");

  // Filtered data
  const filteredStudents = students.filter((s) => {
    const matchesBranch =
      branchFilter === "All Branches" || s.branch === branchFilter;
    const matchesSemester =
      semesterFilter === "All Semesters" || s.semester === semesterFilter;
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.roll.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.branch.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.semester.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesBranch && matchesSemester && matchesSearch;
  });

  // Add Student handler
  const handleAddStudent = (newStudent: Student) => {
    setStudents([...students, newStudent]);
    setShowAddModal(false);
  };

  // Download CSV
  const downloadCSV = () => {
    const header = "ID,Name,Roll,Branch,Semester,Contact,Status,Last Seen\n";
    const rows = filteredStudents
      .map(
        (s) =>
          `${s.id},${s.name},${s.roll},${s.branch},${s.semester},${s.contact},${s.status},${s.lastSeen}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
  };

  return (
    <div className="w-full p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Students Management</h1>
          <p className="text-slate-500">
            Manage student database and access records
          </p>
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          onClick={() => setShowAddModal(true)}
        >
          + Add Student
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-400 p-4 rounded-lg shadow border">
          <p className="text-sm text-slate-800">Total Students</p>
          <p className="text-2xl font-bold">{students.length}</p>
          <p className="text-xs text-slate-800">Registered in system</p>
        </div>
        <div className="bg-green-400 p-4 rounded-lg shadow border">
          <p className="text-sm text-slate-800">Active Students</p>
          <p className="text-2xl font-bold text-green-600">
            {students.filter((s) => s.status === "active").length}
          </p>
          <p className="text-xs text-slate-800">Currently enrolled</p>
        </div>
        <div className="bg-red-400 p-4 rounded-lg shadow border">
          <p className="text-sm text-slate-800">Inactive Students</p>
          <p className="text-2xl font-bold text-red-600">
            {students.filter((s) => s.status === "inactive").length}
          </p>
          <p className="text-xs text-slate-800">Suspended/Graduated</p>
        </div>
      </div>

      {/* Student Table */}
      <div className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-lg font-medium mb-4">Student Database</h2>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Search by name, roll number, branch, or semester..."
            className="flex-1 px-4 py-2 border rounded-lg text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="px-4 py-2 border rounded-lg text-sm"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
          >
            <option>All Branches</option>
            <option>Computer Science</option>
            <option>Electronics</option>
            <option>Mechanical</option>
          </select>
          <select
            className="px-4 py-2 border rounded-lg text-sm"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
          >
            <option>All Semesters</option>
            <option>1th</option>
            <option>2th</option>
            <option>3th</option>
            <option>4th</option>
            <option>5th</option>
            <option>6th</option>
          </select>
          <button
            className="px-3 py-2 border rounded-lg text-sm"
            onClick={downloadCSV}
          >
            ⬇
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">Roll Number</th>
                <th className="p-3">Branch</th>
                <th className="p-3">Semester</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Status</th>
                <th className="p-3">Last Seen</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s) => (
                <tr key={s.id} className="border-b hover:bg-slate-50">
                  <td className="p-3 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">
                      {s.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="font-medium">{s.name}</div>
                      <div className="text-xs text-slate-500">{s.email}</div>
                    </div>
                  </td>
                  <td className="p-3">{s.roll}</td>
                  <td className="p-3">{s.branch}</td>
                  <td className="p-3">{s.semester}</td>
                  <td className="p-3">{s.contact}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        s.status === "active"
                          ? "bg-green-100 text-green-600"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-500">{s.lastSeen}</td>
                  <td className="p-3">
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => setSelectedStudent(s)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Student Profile</h2>
            <p className="text-slate-500 mb-4">Detailed student information</p>

            <div className="space-y-2">
              <p>
                <strong>Name:</strong> {selectedStudent.name}
              </p>
              <p>
                <strong>Roll Number:</strong> {selectedStudent.roll}
              </p>
              <p>
                <strong>Email:</strong> {selectedStudent.email}
              </p>
              <p>
                <strong>Branch:</strong> {selectedStudent.branch}
              </p>
              <p>
                <strong>Semester:</strong> {selectedStudent.semester}
              </p>
              <p>
                <strong>Contact:</strong> {selectedStudent.contact}
              </p>
              <p>
                <strong>Address:</strong> {selectedStudent.address}
              </p>
              <p>
                <strong>Status:</strong> {selectedStudent.status}
              </p>
              <p>
                <strong>Last Seen:</strong> {selectedStudent.lastSeen}
              </p>
              <p>
                <strong>GPA:</strong> {selectedStudent.gpa}
              </p>
              <p>
                <strong>Attendance:</strong> {selectedStudent.attendance}
              </p>
              <div>
                <strong>Subjects:</strong>
                <ul className="list-disc list-inside text-slate-600">
                  {selectedStudent.subjects.map((sub, i) => (
                    <li key={i}>{sub}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                className="px-4 py-2 border rounded-lg"
                onClick={() => setSelectedStudent(null)}
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Download Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Add Student</h2>
            <p className="text-slate-500 mb-4">Enter new student details</p>

            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const newStudent: Student = {
                  id: students.length + 1,
                  name: (form.elements.namedItem("name") as HTMLInputElement).value,
                  email: (form.elements.namedItem("email") as HTMLInputElement).value,
                  roll: (form.elements.namedItem("roll") as HTMLInputElement).value,
                  branch: (form.elements.namedItem("branch") as HTMLInputElement).value,
                  semester: (form.elements.namedItem("semester") as HTMLInputElement).value,
                  contact: (form.elements.namedItem("contact") as HTMLInputElement).value,
                  status: "active",
                  lastSeen: new Date().toISOString().split("T")[0],
                  gpa: "0.0",
                  attendance: "0%",
                  subjects: [],
                  address: "India",
                };
                handleAddStudent(newStudent);
              }}
            >
              <input name="name" placeholder="Name" className="w-full p-2 border rounded" required />
              <input name="email" placeholder="Email" className="w-full p-2 border rounded" required />
              <input name="roll" placeholder="Roll Number" className="w-full p-2 border rounded" required />
              <input name="branch" placeholder="Branch" className="w-full p-2 border rounded" required />
              <input name="semester" placeholder="Semester" className="w-full p-2 border rounded" required />
              <input name="contact" placeholder="Contact" className="w-full p-2 border rounded" required />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  className="px-4 py-2 border rounded-lg"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
