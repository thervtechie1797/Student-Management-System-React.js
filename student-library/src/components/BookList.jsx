import React from "react";

export default function BookList({ books, deleteBook }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-3">📚 Book List</h2>
      {books.length === 0 ? (
        <p className="text-gray-500">No books available yet.</p>
      ) : (
        <ul className="divide-y">
          {books.map((book) => (
            <li
              key={book.id}
              className="flex justify-between items-center py-2"
            >
              <span>
                <span className="font-medium">{book.title}</span> by{" "}
                {book.author}
              </span>
              <button
                onClick={() => deleteBook(book.id)}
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
