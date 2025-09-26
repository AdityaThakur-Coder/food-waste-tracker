import { useEffect, useState } from "react";
import Header from "../components/Header";
import FoodCard from "../components/FoodCard";

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", date: "", location: "" });

  useEffect(() => {
    const saved = localStorage.getItem("foods");
    if (saved) setFoods(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("foods", JSON.stringify(foods));
  }, [foods]);

  const addFood = (e) => {
    e.preventDefault();
    if (!form.name || !form.quantity || !form.date) return;
    setFoods([...foods, { ...form, id: Date.now() }]);
    setForm({ name: "", quantity: "", date: "", location: "" });
  };

  const deleteFood = (id) => {
    setFoods(foods.filter(f => f.id !== id));
  };

  const clearAll = () => {
    setFoods([]);
  };

  const total = foods.reduce((sum, f) => sum + Number(f.quantity || 0), 0);

  return (
    <div>
      <Header />
      <main>
        <div className="stats">
          <div><strong>Total Logs:</strong> {foods.length}</div>
          <div><strong>Total Quantity:</strong> {total} kg</div>
        </div>

        <form onSubmit={addFood}>
          <input
            type="text"
            placeholder="Food Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Quantity (kg)"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
          <button type="submit">Add Entry</button>
        </form>

        {foods.map((f) => (
          <FoodCard key={f.id} food={f} onDelete={deleteFood} />
        ))}

        {foods.length > 0 && (
          <button onClick={clearAll} style={{ marginTop: "1rem", background: "#dc2626" }}>
            🧹 Clear All
          </button>
        )}
      </main>
      <footer>© {new Date().getFullYear()} Food Waste Tracker | Awareness App</footer>
    </div>
  );
}
