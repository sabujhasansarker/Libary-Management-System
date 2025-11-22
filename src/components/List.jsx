import { BookOpen, Edit2, Trash2 } from "lucide-react";

const List = ({ books, hendelDelete, hendelEdit }) => {
  return (
    <table className="w-full text-left table-auto mt-10 bg-[#f5f5f5] rounded-[30px] overflow-hidden">
      <thead>
        <tr className="bg-[#e0e0e0] text-[#333] font-medium capitalize text-sm leading-normal">
          <th className="py-[20px] px-6 text-left">Cover Image</th>
          <th className="py-[20px] px-6 text-left">Title</th>
          <th className="py-[20px] px-6 text-left">Author</th>
          <th className="py-[20px] px-6 text-left">Genre</th>
          <th className="py-[20px] px-6 text-left">Copies</th>
          <th className="py-[20px] px-6 text-left">Created At</th>
          <th className="py-[20px] px-6 text-center">Action</th>
        </tr>
      </thead>
      <tbody className="text-gray-600 text-sm font-medium w-full">
        {books.length > 0 ? (
          books.map((book, index) => (
            <tr
              key={book.id}
              className={`border-b border-gray-200 hover:bg-gray-100 hover:text-gray-900 ${
                index % 2 === 0 ? "bg-gray-50" : ""
              } ${index === books.length - 1 ? "border-b-0" : ""}`}
            >
              <td className="py-3 px-6">
                {book.cover_image ? (
                  <img
                    src={book.cover_image}
                    alt="Cover"
                    className="w-12 h-12 object-cover rounded"
                  />
                ) : (
                  <BookOpen className="w-12 h-12 object-cover rounded bg-[#e0e0e0] p-2 text-gray-400" />
                )}
              </td>
              <td className="py-[30px] px-6 font-medium">{book.title}</td>
              <td className="py-[30px] px-6 font-medium">{book.author}</td>
              <td className="py-[30px] px-6 font-medium">
                {book.genre ? book.genre : "N/A"}
              </td>
              <td className="py-[30px] px-6 font-medium">{book.copies}</td>
              <td className="py-[30px] px-6 font-medium">{book.created_at}</td>
              <td className="py-[30px] px-6 text-center">
                <button
                  onClick={() => hendelEdit(book)}
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded text-xs mr-2 cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-xs cursor-pointer"
                  onClick={() => hendelDelete(book.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="text-center py-20 text-[20px] font-bold">
              No books found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};
export default List;
