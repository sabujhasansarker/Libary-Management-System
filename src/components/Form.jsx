import { useEffect, useState } from "react";

const Form = ({ hendelAdd, hendelEdit, updateBook }) => {
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genre: "",
    copies: "",
  });
  useEffect(() => {
    if (updateBook) {
      setNewBook(updateBook);
    }
  }, [updateBook]);
  const { title, author, genre, copies } = newBook;
  const hendelSubmit = (e) => {
    e.preventDefault();
    const newBook = {
      id: Date.now(),
      title,
      author,
      genre,
      copies,
      createdAt: new Date().toISOString(),
    };
    if (updateBook) {
      hendelEdit(updateBook.id, newBook);
    } else {
      hendelAdd(newBook);
    }
    setNewBook({
      title: "",
      author: "",
      genre: "",
      copies: "",
    });
  };
  return (
    <form
      onSubmit={hendelSubmit}
      className="p-10 bg-[#f5f5f5] rounded-[30px] mt-10"
    >
      <div className="flex flex-row gap-4 mb-4">
        <div className="text-left">
          <label
            htmlFor="coverImage"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Cover Image
          </label>
          <input
            type="file"
            id="coverImage"
            className="border rounded w-full py-2 placeholder-gray-500 px-3 text-gray-300 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="text-left">
          <label
            htmlFor="title"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            placeholder="Book Title"
            name="title"
            value={title}
            onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            className="border rounded w-full py-2 placeholder-gray-500 px-3 border-gray-300 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="text-left">
          <label
            htmlFor="author"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Author
          </label>
          <input
            type="text"
            id="author"
            placeholder="Author Name"
            name="author"
            value={author}
            onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            className="border rounded w-full py-2 placeholder-gray-500 px-3 border-gray-300 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="text-left">
          <label
            htmlFor="genre"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Genre
          </label>
          <select
            name="genre"
            value={genre}
            onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
            className="border rounded w-full py-[6px] placeholder-gray-500 px-3 border-gray-300 leading-tight focus:outline-none focus:shadow-outline"
          >
            <option value="" disabled>
              Select Genre
            </option>
            <option value="Fantasy">Fantasy</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Mystery">Mystery</option>
            <option value="Horror">Horror</option>
            <option value="Romance">Romance</option>
            <option value="Non-Fiction">Non-Fiction</option>
          </select>
        </div>
        <div className="text-left">
          <label
            htmlFor="copies"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Copies
          </label>
          <input
            type="number"
            id="copies"
            placeholder="Number of copies"
            name="copies"
            value={copies}
            onChange={(e) => setNewBook({ ...newBook, copies: e.target.value })}
            min="0"
            className="border rounded w-full py-2 placeholder-gray-500 px-3 border-gray-300 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
      </div>
      <button
        type="submit"
        className="bg-[#4CAF50] cursor-pointer hover:bg-[#45a049] block text-white font-bold py-3 px-10 rounded focus:outline-none focus:shadow-outline"
      >
        Add Book
      </button>
    </form>
  );
};
export default Form;
