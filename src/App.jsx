import { useState } from "react";
import "./App.css";

export default function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "1984", author: "George Orwell" },
    { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee" }
  ]);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = e => {
    e.preventDefault();
    if (title.trim() && author.trim()) {
      setBooks([
        ...books,
        { id: Date.now(), title: title.trim(), author: author.trim() }
      ]);
      setTitle("");
      setAuthor("");
    }
  };

  const removeBook = id => setBooks(books.filter(b => b.id !== id));

  const shown = books.filter(
    b =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="library-container">
      <h1 style={{
        margin: 0,
        marginBottom: 14,
        fontWeight: 'bold',
        fontSize: 32,
        textAlign: 'left'
      }}>
        Library Management
      </h1>
      <input
        className="search-box"
        placeholder="Search by title or author"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <form className="add-form" onSubmit={addBook}>
        <input
          placeholder="New book title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder="New book author"
          value={author}
          onChange={e => setAuthor(e.target.value)}
        />
        <button type="submit">Add Book</button>
      </form>
      <div className="book-list">
        {shown.map(b => (
          <div className="book-item" key={b.id}>
            <span>
              <strong>{b.title}</strong> by {b.author}
            </span>
            <button onClick={() => removeBook(b.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
