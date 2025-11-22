import { useState } from "react";
import "./App.css";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const [books, setBooks] = useState([
    {
      id: "1",
      coverImage:
        "https://www.svgrepo.com/show/508699/landscape-placeholder.svg",
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      genre: "Fantasy",
      copies: 15,
      createdAt: "2023-01-15",
    },
    {
      id: "2",
      coverImage: "",
      title: "1984",
      author: "George Orwell",
      genre: "Dystopian",
      copies: 8,
      createdAt: "2023-02-20",
    },
    {
      id: "3",
      coverImage: "",
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      genre: "",
      copies: 12,
      createdAt: "2023-03-10",
    },
  ]);
  const [updateBook, setUpdateBook] = useState(null);
  const hendelDelete = (id) => {
    const newBooks = books.filter((book) => book.id !== id);
    setBooks(newBooks);
  };
  const hendelAdd = (newBook) => {
    const newBooks = [...books, newBook];
    setBooks(newBooks);
  };
  const hendelEdit = (id, updatedBook) => {
    const newBooks = books.map((book) => (book.id === id ? updatedBook : book));
    setBooks(newBooks);
    setUpdateBook(null);
  };

  return (
    <div className="container mx-auto py-20 max-w-[1280px]">
      <h1 className="!text-[30px] !font-bold !underline !capitalize !text-center">
        Libary Management System
      </h1>
      <Form
        hendelAdd={hendelAdd}
        hendelEdit={hendelEdit}
        updateBook={updateBook}
      />
      <List
        books={books}
        hendelDelete={hendelDelete}
        hendelEdit={setUpdateBook}
      />
    </div>
  );
}

export default App;
