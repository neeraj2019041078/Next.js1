"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: 1 });

  // Fetch items
  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.json())
      .then(setItems);
  }, []);

  // Add item
  const addItem = async () => {
    const res = await fetch("/api/hello", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const newItem = await res.json();
    setItems([...items, newItem]);
    setForm({ name: "", quantity: 1 });
  };

  // Delete item
  const deleteItem = async (id) => {
    await fetch(`/api/hello/${id}`, { method: "DELETE" });
    setItems(items.filter((i) => i._id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">CRUD with Next.js + MongoDB Atlas</h1>

      {/* Form */}
      <div className="mt-4 flex gap-2">
        <input
          className="border p-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2"
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
        <button className="bg-blue-500 text-white px-4" onClick={addItem}>
          Add
        </button>
      </div>

      {/* List */}
      <ul className="mt-6 space-y-2">
        {items.map((item) => (
          <li key={item._id} className="flex justify-between border p-2">
            <span>
              {item.name} ({item.quantity})
            </span>
            <button
              className="bg-red-500 text-white px-3"
              onClick={() => deleteItem(item._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
