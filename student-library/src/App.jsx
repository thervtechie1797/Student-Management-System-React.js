import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import BooksPage from "./pages/BooksPage";
import StudentsPage from "./pages/StudentsPage";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/students" element={<StudentsPage />} />
      </Routes>
    </div>
  );
};

export default App;
