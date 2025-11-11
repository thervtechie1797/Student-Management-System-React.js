import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navClass = ({ isActive }) => {
    isActive ? "text-yellow-300 font-semibold" : "hover:underline";
  };

  return (
    <nav className="bg-indigo-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">
        <NavLink to="/">🎓 Student Library</NavLink>
      </h1>
      <div className="space-x-4">
        <NavLink to="/" className={navClass}>
          Dashboard
        </NavLink>
        <NavLink to="/books" className={navClass}>
          Books
        </NavLink>
        <NavLink to="/students" className={navClass}>
          Students
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
