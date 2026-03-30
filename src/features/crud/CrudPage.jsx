import { useState } from "react";

export default function CrudPage() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const addItem = () => {
    if (!input) return;
    setItems([...items, { id: Date.now(), name: input }]);
    setInput("");
  };

  const deleteItem = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

        <h2 className="text-xl font-bold mb-4">CRUD Page</h2>

        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 flex-1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={addItem}
            className="bg-blue-500 text-white px-4"
          >
            Add
          </button>
        </div>

        <p>Total: {items.length}</p>

        {items.map((item) => (
          <div key={item.id} className="flex justify-between mt-2">
            <span>{item.name}</span>
            <button
              onClick={() => deleteItem(item.id)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}