import { useEffect, useState } from "react";
import axios from "axios";
import CompanyCard from "./components/CompanyCard";
import FilterSidebar from "./components/FilterSidebar";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    fetchCompanies();
  }, []);

  useEffect(() => {
    let filtered = [...companies];

    if (search) {
      filtered = filtered.filter((company) => company.companyName === search);
    }

    if (industry) {
      filtered = filtered.filter((company) => company.industry === industry);
    }

    if (country) {
      filtered = filtered.filter((company) => company.country === country);
    }

    setFilteredCompanies(filtered);
  }, [search, industry, country, companies]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/companies");
      setCompanies(res.data);
      setFilteredCompanies(res.data);
    } catch (error) {
      console.error("Error fetching companies:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-100 font-sans">
      {/* Header */}
      <div className="bg-blue-900 text-white text-center py-6 text-3xl md:text-4xl font-bold shadow-md break-words">
        Company Explorer Dashboard
      </div>

      <div className="flex flex-col md:flex-row gap-6 p-6 items-start w-full">
        {/* Sidebar */}
        <FilterSidebar
          companies={companies}
          setIndustry={setIndustry}
          setCountry={setCountry}
          setSearch={setSearch}
          setFilteredCompanies={setFilteredCompanies}
        />

        {/* Main Content */}
        <div className="flex-1 w-full min-w-0">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
            <div className="bg-blue-600 text-white rounded-2xl p-6 text-center shadow">
              <h1 className="text-4xl font-bold">{companies.length}</h1>
              <p className="mt-1">Total Companies</p>
            </div>

            <div className="bg-emerald-500 text-white rounded-2xl p-6 text-center shadow">
              <h1 className="text-4xl font-bold">
                {[...new Set(companies.map((c) => c.industry))].length}
              </h1>
              <p className="mt-1">Industries</p>
            </div>

            <div className="bg-orange-500 text-white rounded-2xl p-6 text-center shadow">
              <h1 className="text-4xl font-bold">
                {[...new Set(companies.map((c) => c.country))].length}
              </h1>
              <p className="mt-1">Countries</p>
            </div>
          </div>

          {/* Horizontal Scroll Cards */}
          {loading ? (
            <div className="text-center text-slate-500 text-lg py-16">
              Loading companies...
            </div>
          ) : filteredCompanies.length > 0 ? (
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory max-w-full">
              {filteredCompanies.map((company) => (
                <div
                  key={company._id}
                  className="flex-none w-80 snap-start"
                >
                  <CompanyCard company={company} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-500 text-lg py-16">
              No companies match your filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;