import React, { useState } from "react";

export default function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !grade.trim()) return;
    addStudent({ name, grade });
    setName("");
    setGrade("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-2xl shadow mb-6"
    >
      <h2 className="text-lg font-semibold mb-3">🎓 Add New Student</h2>
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full md:w-1/2"
        />
        <input
          type="text"
          placeholder="Grade / Class"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          className="border p-2 rounded w-full md:w-1/2"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
      </div>
    </form>
  );
}
