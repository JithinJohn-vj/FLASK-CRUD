interface Props {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  setPage: (page: number) => void;
}

export default function Pagination({ totalItems, itemsPerPage, currentPage, setPage }: Props) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="flex justify-center mt-6 space-x-2">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i + 1}
          onClick={() => setPage(i + 1)}
          className={`px-3 py-1 rounded ${
            currentPage === i + 1
              ? "bg-blue-500 text-white"
              : "bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}