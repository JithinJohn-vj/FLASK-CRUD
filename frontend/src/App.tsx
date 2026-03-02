import { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import ItemCard from "./components/ItemCard";
import ItemForm from "./components/ItemForm";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import DarkModeToggle from "./components/DarkModeToggle";

interface Item {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Item | null>(null);
  const itemsPerPage = 5;

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://127.0.0.1:5000/items");
      setItems(res.data);
    } catch (err) {
      toast.error("Failed to load items");
    }
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const handleAddOrUpdate = async (name: string, description: string) => {
    try {
      if (editItem) {
        await axios.put(`http://127.0.0.1:5000/items/${editItem.id}`, { name, description });
        toast.success("Item updated!");
      } else {
        await axios.post("http://127.0.0.1:5000/items", { name, description });
        toast.success("Item added!");
      }
      setEditItem(null);
      setModalOpen(false);
      fetchItems();
    } catch {
      toast.error("Operation failed");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/items/${id}`);
      toast.success("Item deleted!");
      fetchItems();
    } catch {
      toast.error("Delete failed");
    }
  };

  const filteredItems = items.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
  const paginatedItems = filteredItems.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <Toaster position="top-right" />
      <Header />
      <button
        onClick={() => setModalOpen(true)}
        className="px-4 py-2 bg-green-500 text-white rounded mb-4"
      >
        Add Item
      </button>
      <SearchBar query={query} setQuery={setQuery} />

      {loading ? <p>Loading...</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedItems.map(item => (
            <ItemCard key={item.id} {...item} 
              onEdit={() => { setEditItem(item); setModalOpen(true); }}
              onDelete={() => handleDelete(item.id)}
            />
          ))}
        </div>
      )}

      <Pagination
        totalItems={filteredItems.length}
        itemsPerPage={itemsPerPage}
        currentPage={page}
        setPage={setPage}
      />

      {modalOpen && (
        <ItemForm
          initialData={editItem || undefined}
          onSubmit={handleAddOrUpdate}
          onClose={() => { setModalOpen(false); setEditItem(null); }}
        />
      )}
    </div>
  );
}

export default App;