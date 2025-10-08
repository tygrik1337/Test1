import AddBookForm from "./AddBookForm";
import SearchBar from "./SearchBar";
import BookTable from "./BookTable";
import { useBooks } from "../hooks/useBooks";

export default function AddressBook() {
  const { books, addBook, updateBook, deleteBook, searchTerm, setSearchTerm } = useBooks();

  return (
    <div className="address-book">
      <h1>Address Book</h1>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <AddBookForm onAdd={addBook} />

      <BookTable books={books} onUpdate={updateBook} onDelete={deleteBook} />
    </div>
  );
}
