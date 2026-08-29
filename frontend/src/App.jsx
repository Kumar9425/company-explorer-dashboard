import { useEffect, useState } from "react";
import axios from "axios";
import CompanyCard from "./components/CompanyCard";
import FilterSidebar from "./components/FilterSidebar";

function App() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/companies");
      setCompanies(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <FilterSidebar />

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          padding: "20px",
          flex: 1,
        }}
      >
        {companies.map((company) => (
          <CompanyCard
            key={company._id}
            company={company}
          />
        ))}
      </div>
    </div>
  );
}

export default App;