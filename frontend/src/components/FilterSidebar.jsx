function FilterSidebar() {
  return (
    <div
      style={{
        width: "250px",
        padding: "20px",
        borderRight: "1px solid #ddd",
      }}
    >
      <h2>Filters</h2>

      <div>
        <label>Company Name</label>
        <select style={{ width: "100%", marginBottom: "10px" }}>
          <option>All</option>
        </select>
      </div>

      <div>
        <label>Industry</label>
        <select style={{ width: "100%", marginBottom: "10px" }}>
          <option>All</option>
        </select>
      </div>

      <div>
        <label>Country</label>
        <select style={{ width: "100%", marginBottom: "10px" }}>
          <option>All</option>
        </select>
      </div>

      <button>Show All</button>
    </div>
  );
}

export default FilterSidebar;