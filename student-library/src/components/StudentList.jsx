import React from "react";

export default function StudentList({ students, deleteStudent }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-3">👩‍🎓 Student List</h2>
      {students.length === 0 ? (
        <p className="text-gray-500">No students enrolled yet.</p>
      ) : (
        <ul className="divide-y">
          {students.map((student) => (
            <li
              key={student.id}
              className="flex justify-between items-center py-2"
            >
              <span>
                <span className="font-medium">{student.name}</span> — Grade{" "}
                {student.grade}
              </span>
              <button
                onClick={() => deleteStudent(student.id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
