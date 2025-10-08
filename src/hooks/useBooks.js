import { useState, useEffect } from "react";
import { loadBooks, saveBooks } from "../services/storage";

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setBooks(loadBooks());
  }, []);

  useEffect(() => {
    saveBooks(books);
  }, [books]);

  const addBook = (book) => {
    const newBook = { ...book, id: Date.now() };
    setBooks((prev) => [newBook, ...prev]);
  };

  const updateBook = (id, updatedFields) => {
    setBooks((prev) => prev.map(b => b.id === id ? { ...b, ...updatedFields } : b));
  };

  const deleteBook = (id) => {
    setBooks((prev) => prev.filter(b => b.id !== id));
  };

  const filtered = books.filter(b => {
    const s = searchTerm.trim().toLowerCase();
    if (!s) return true;
    return (
      b.firstName.toLowerCase().includes(s) ||
      b.lastName.toLowerCase().includes(s) ||
      b.phone.toLowerCase().includes(s)
    );
  });

  return {
    books: filtered,
    rawBooksCount: books.length,
    addBook,
    updateBook,
    deleteBook,
    searchTerm,
    setSearchTerm,
  };
};
