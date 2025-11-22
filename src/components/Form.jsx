import { Image } from "lucide-react";
import { useEffect, useState } from "react";

const Form = ({ hendelAdd, hendelEdit, updateBook }) => {
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    genre: "",
    copies: "",
    cover_image: "",
  });
  useEffect(() => {
    if (updateBook) {
      setNewBook(updateBook);
    }
  }, [updateBook]);
  const { title, author, genre, copies, cover_image } = newBook;
  const hendelSubmit = (e) => {
    e.preventDefault();
    let newBook = {
      title,
      author,
      genre,
      copies,
      cover_image,
    };
    if (updateBook) {
      newBook.id = Number(updateBook.id);
      hendelEdit(newBook.id, newBook);
    } else {
      hendelAdd(newBook);
    }
    setNewBook({
      title: "",
      author: "",
      genre: "",
      copies: "",
      cover_image: "",
    });
  };
  const fields = [
    {
      label: "Title",
      id: "title",
      type: "text",
      placeholder: "Book Title",
      name: "title",
      value: title,
    },
    {
      label: "Author",
      id: "author",
      type: "text",
      placeholder: "Author Name",
      name: "author",
      value: author,
    },
    {
      label: "Genre",
      id: "genre",
      type: "select",
      placeholder: "Genre",
      name: "genre",
      value: genre,
    },
    {
      label: "Copies",
      id: "copies",
      type: "number",
      placeholder: "Copies",
      name: "copies",
      value: copies,
    },
  ];
  const hendelCoverImage = (e) => {
    if (typeof wp !== "undefined" && wp.media) {
      const frame = wp.media({
        multiple: false,
      });

      frame.on("select", function () {
        const attachment = frame.state().get("selection").first().toJSON();
        setNewBook({ ...newBook, cover_image: attachment.url });
      });

      frame.open();
    }
  };
  return (
    <form
      onSubmit={hendelSubmit}
      className="p-10 !bg-[#fff] rounded-[30px] mt-10"
    >
      <div className="flex flex-row gap-4 mb-4">
        <div className="text-left w-full">
          <label
            htmlFor="cover_image"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Cover Image
          </label>
          <div
            className="flex flex-row gap-2 cursor-pointer"
            onClick={(e) => hendelCoverImage(e)}
          >
            {cover_image?.length > 0 ? (
              <img src={cover_image} alt="Cover Image" className="h-20" />
            ) : (
              <Image className="w-20 h-20" />
            )}
          </div>
        </div>
        {fields.map((field) =>
          field.type === "select" ? (
            <div className="text-left w-full" key={field.id}>
              <label
                htmlFor={field.id}
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                {field.label}
              </label>
              <select
                name={field.name}
                value={field.value}
                onChange={(e) =>
                  setNewBook({ ...newBook, [field.name]: e.target.value })
                }
                className="!border !rounded !w-full !py-2 !placeholder-gray-500 !px-3 !border-gray-300 !leading-tight !focus:outline-none !focus:shadow-outline"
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
          ) : (
            <div key={field.id} className="text-left w-full">
              <label
                htmlFor={field.id}
                className="block text-gray-700 text-sm font-bold mb-2"
              >
                {field.label}
              </label>
              <input
                type={field.type}
                id={field.id}
                placeholder={field.placeholder}
                name={field.name}
                value={field.value}
                onChange={(e) =>
                  setNewBook({ ...newBook, [field.name]: e.target.value })
                }
                className="!border !rounded !w-full !py-2 !placeholder-gray-500 !px-3 !border-gray-300 !leading-tight !focus:outline-none !focus:shadow-outline"
              />
            </div>
          )
        )}
      </div>
      <button
        type="submit"
        disabled={updateBook === newBook}
        className="bg-[#4CAF50] !text-[16px] cursor-pointer hover:bg-[#45a049] disabled:cursor-not-allowed disabled:bg-gray-400 block text-white font-bold py-3 px-10 rounded focus:outline-none focus:shadow-outline"
      >
        {updateBook ? "Update Book" : "Add Book"}
      </button>
    </form>
  );
};
export default Form;
