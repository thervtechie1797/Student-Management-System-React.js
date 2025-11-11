import React from "react";
import { useSelector } from "react-redux";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const books = useSelector((state) => state.books);
  const students = useSelector((state) => state.students);
  const navigate = useNavigate();

  const totalBooks = books.length;
  const totalStudents = students.length;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">
        📊 Library Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-6 mb-10">
        <Motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white shadow rounded-2xl p-6 flex flex-col items-center text-center"
        >
          <div className="text-5xl mb-2">📚</div>
          <h2 className="text-lg font-semibold text-gray-800">Total Books</h2>
          <p className="text-3xl font-bold text-indigo-600">{totalBooks}</p>
        </Motion.div>

        <Motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white shadow rounded-2xl p-6 flex flex-col items-center text-center"
        >
          <div className="text-5xl mb-2">👩‍🎓</div>
          <h2 className="text-lg font-semibold text-gray-800">
            Total Students
          </h2>
          <p className="text-3xl font-bold text-indigo-600">{totalStudents}</p>
        </Motion.div>

        <Motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white shadow rounded-2xl p-6 flex flex-col items-center text-center"
        >
          <div className="text-5xl mb-2">📖</div>
          <h2 className="text-lg font-semibold text-gray-800">
            Books Issued (Coming Soon)
          </h2>
          <p className="text-3xl font-bold text-indigo-600">0</p>
        </Motion.div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          ⚡ Quick Actions
        </h2>
        <div className="flex flex-wrap gap-4">
          <Motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/books")}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 shadow"
          >
            ➕ Manage Books
          </Motion.button>
          <Motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/students")}
            className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 shadow"
          >
            👩‍🎓 Manage Students
          </Motion.button>
          <Motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-yellow-500 text-white px-5 py-2 rounded-lg shadow opacity-70 cursor-not-allowed"
          >
            🔜 Issue Books (Coming Soon)
          </Motion.button>
        </div>
      </div>

      {/* Motivational Quote */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-10 text-center text-gray-600 italic"
      >
        “A library is not a luxury but one of the necessities of life.” — Henry
        Ward Beecher
      </Motion.div>
    </div>
  );
}
