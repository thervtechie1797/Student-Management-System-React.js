import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addStudent, deleteStudent } from "../features/studentsSlice";
import { motion as Motion } from "framer-motion";
import AddStudentForm from "../components/AddStudentForm";

export default function StudentsPage() {
  const students = useSelector((state) => state.students);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  // Filter and sort students
  const filteredStudents = students
    .filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.grade.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortBy === "name"
        ? a.name.localeCompare(b.name)
        : a.grade.localeCompare(b.grade)
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">
        👩‍🎓 Manage Students
      </h1>

      <AddStudentForm addStudent={(student) => dispatch(addStudent(student))} />

      {/* Search & Sort */}
      <div className="flex flex-col md:flex-row justify-between mb-5 gap-3">
        <input
          type="text"
          placeholder="🔍 Search by name or grade..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded-md w-full md:w-2/3"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded-md w-full md:w-1/3"
        >
          <option value="name">Sort by Name</option>
          <option value="grade">Sort by Grade</option>
        </select>
      </div>

      {/* Student Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStudents.length === 0 ? (
          <p className="text-gray-500">No students found.</p>
        ) : (
          filteredStudents.map((student) => (
            <Motion.div
              key={student.id}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow p-4 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {student.name}
                </h3>
                <p className="text-gray-600 italic mb-2">
                  Grade: {student.grade}
                </p>
              </div>
              <button
                onClick={() => dispatch(deleteStudent(student.id))}
                className="self-end bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
              >
                Delete
              </button>
            </Motion.div>
          ))
        )}
      </div>
    </div>
  );
}
