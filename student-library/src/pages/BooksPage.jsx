import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addBook, deleteBook } from "../features/booksSlice";
import { motion as Motion } from "framer-motion";
import AddBookForm from "../components/AddBookForm";

export default function BooksPage() {
  const books = useSelector((state) => state.books);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("title");

  // Filter and sort books
  const filteredBooks = books
    .filter(
      (b) =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortBy === "title"
        ? a.title.localeCompare(b.title)
        : a.author.localeCompare(b.author)
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">
        📚 Manage Books
      </h1>

      <AddBookForm addBook={(book) => dispatch(addBook(book))} />

      {/* Search & Sort */}
      <div className="flex flex-col md:flex-row justify-between mb-5 gap-3">
        <input
          type="text"
          placeholder="🔍 Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded-md w-full md:w-2/3"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded-md w-full md:w-1/3"
        >
          <option value="title">Sort by Title</option>
          <option value="author">Sort by Author</option>
        </select>
      </div>

      {/* Book List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBooks.length === 0 ? (
          <p className="text-gray-500">No books found.</p>
        ) : (
          filteredBooks.map((book) => (
            <Motion.div
              key={book.id}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow p-4 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {book.title}
                </h3>
                <p className="text-gray-600 italic mb-2">by {book.author}</p>
              </div>
              <button
                onClick={() => dispatch(deleteBook(book.id))}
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
