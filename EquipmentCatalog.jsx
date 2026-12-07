import React, { useState } from "react";

export default function EquipmentCatalog({ equipmentList = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEquipment =
    selectedCategory === "All"
      ? equipmentList
      : equipmentList.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <h2>AgriRent Equipment Catalog</h2>
      <button onClick={() => setSelectedCategory("All")}>All</button>
      <button onClick={() => setSelectedCategory("Tractors")}>Tractors</button>
      <button onClick={() => setSelectedCategory("Harvesters")}>Harvesters</button>
      <button onClick={() => setSelectedCategory("Rotavators")}>Rotavators</button>

      {filteredEquipment.map((eq) => (
        <div key={eq.id}>
          <h3>{eq.name}</h3>
          <p>Location: {eq.location} | Rate: ₹{eq.dailyRate}/day</p>
        </div>
      ))}
    </div>
  );
}