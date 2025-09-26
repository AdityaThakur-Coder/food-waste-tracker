export default function FoodCard({ food, onDelete }) {
  return (
    <div className="card">
      <h3>{food.name}</h3>
      <p><strong>Quantity:</strong> {food.quantity}</p>
      <p><strong>Date:</strong> {food.date}</p>
      <p><strong>Location:</strong> {food.location}</p>
      <button onClick={() => onDelete(food.id)}>🗑️ Delete</button>
    </div>
  );
}
