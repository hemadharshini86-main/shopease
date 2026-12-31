function FilterSidebar() {
  const categories = ["Home Decor", "Kitchenware", "Garden & Outdoor", "Custom Creations", "Personalized Gift", "Unique Creations"];
  const prices = [ "₹100–₹200", "₹200–₹500", "Above ₹500"];

  return (
    <aside>
      <h3>Categories</h3>
      {categories.map((c) => <label key={c}><input type="checkbox" /> {c}</label>)}

      <h3>Price Range</h3>
      {prices.map((p) => <label key={p}><input type="checkbox" /> {p}</label>)}

      <h3>Sort By</h3>
      <select>
        <option>Most Popular</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
      </select>
    </aside>
  );
}

export default FilterSidebar;