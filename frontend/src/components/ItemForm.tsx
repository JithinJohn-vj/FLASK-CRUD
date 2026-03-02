import { useState, useEffect } from "react";

interface Props {
  onSubmit: (name: string, description: string) => void;
  onClose: () => void;
  initialData?: { name: string; description: string };
}

export default function ItemForm({ onSubmit, onClose, initialData }: Props) {
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");

  const handleSubmit = () => {
    if (name.trim() === "") return;
    onSubmit(name, description);
    setName("");
    setDescription("");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96">
        <h2 className="text-xl font-bold mb-4">{initialData ? "Edit" : "Add"} Item</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-2 p-2 border rounded"
        />
        <div className="flex justify-end gap-2">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>Cancel</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={handleSubmit}>
            {initialData ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}