import { useEffect, useState } from "react";
import "./App.css";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const wpData = window.dlmsData;
  const [books, setBooks] = useState([
    {
      id: "1",
      cover_image:
        "https://www.svgrepo.com/show/508699/landscape-placeholder.svg",
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      genre: "Fantasy",
      copies: 15,
      created_at: "2023-01-15",
    },
    {
      id: "2",
      cover_image: "",
      title: "1984",
      author: "George Orwell",
      genre: "Dystopian",
      copies: 8,
      created_at: "2023-02-20",
    },
    {
      id: "3",
      cover_image: "",
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      genre: "",
      copies: 12,
      created_at: "2023-03-10",
    },
  ]);
  const [updateBook, setUpdateBook] = useState(null);
  const [message, setMessage] = useState({ success: false, message: "" });
  const hendelAdd = async (newBook) => {
    const response = await fetch(`${wpData.apiUrl}/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-WP-Nonce": wpData.nonce,
      },
      body: JSON.stringify(newBook),
    });
    const data = await response.json();
    setMessage({ success: data.success, message: data.message });
    hendelFetchData();
    setTimeout(() => {
      setMessage({ success: false, message: "" });
    }, 3000);
  };
  const hendelDelete = async (id) => {
    const response = await fetch(`${wpData.apiUrl}/delete/${id}`, {
      method: "DELETE",
      headers: {
        "X-WP-Nonce": wpData.nonce,
      },
    });
    const data = await response.json();
    setMessage({ success: data.success, message: data.message });
    hendelFetchData();
    setTimeout(() => {
      setMessage({ success: false, message: "" });
    }, 3000);
  };
  const hendelEdit = async (id, updatedBook) => {
    const response = await fetch(`${wpData.apiUrl}/edit/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-WP-Nonce": wpData.nonce,
      },
      body: JSON.stringify(updatedBook),
    });
    const data = await response.json();
    setMessage({
      success: data.success ? data.success : false,
      message: data.message,
    });
    hendelFetchData();
    setTimeout(() => {
      setMessage({ success: false, message: "" });
    }, 3000);
    setUpdateBook(null);
  };
  const hendelFetchData = async () => {
    const response = await fetch(`${wpData.apiUrl}/list`);
    const data = await response.json();
    setBooks(data);
  };
  useEffect(() => {
    hendelFetchData();
  }, []);
  return (
    <div className="container mx-auto py-20 max-w-[1280px]">
      <h1 className="!text-[30px] !font-bold !underline !capitalize !text-center">
        Libary Management System
      </h1>
      {message.success === true && message.message && (
        <div className="!text-[18px] !inline-block !font-medium !mt-10 !bg-green-400 !text-dark !py-3 !px-6 !rounded-[10px]">
          {message.message}
        </div>
      )}
      {message.success === false && message.message && (
        <div className="!text-[18px] !inline-block !font-medium !mt-10 !bg-red-400 !text-white !py-3 !px-6 !rounded-[10px]">
          {message.message}
        </div>
      )}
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
