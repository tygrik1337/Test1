import BookRow from "./BookRow";

export default function BookTable({ books, onUpdate, onDelete }) {
  if (!books || books.length === 0) {
    return <div className="no-data">No data to display.</div>;
  }

  return (
    <table className="book-table">
      <thead>
        <tr>
          <th>id</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map(b => (
          <BookRow key={b.id} book={b} onUpdate={onUpdate} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  );
}
