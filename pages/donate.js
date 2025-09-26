import Header from "../components/Header";

export default function Donate() {
  const ngos = [
    { name: "Robin Hood Army", location: "Mumbai" },
    { name: "Feeding India", location: "Delhi" },
    { name: "No Food Waste", location: "Chennai" },
  ];

  return (
    <div>
      <Header />
      <main>
        <h2>Nearby Donation Centers</h2>
        {ngos.map((n, i) => (
          <div key={i} className="card">
            <h3>{n.name}</h3>
            <p>Location: {n.location}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
