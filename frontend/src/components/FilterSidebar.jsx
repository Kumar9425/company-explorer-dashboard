function FilterSidebar({
  companies,
  setIndustry,
  setCountry,
  setSearch,
  setFilteredCompanies,
}) {
  const companyNames = [...new Set(companies.map((c) => c.companyName))];
  const industries = [...new Set(companies.map((c) => c.industry))];
  const countries = [...new Set(companies.map((c) => c.country))];

  const showAll = () => {
    setIndustry("");
    setCountry("");
    setSearch("");
    setFilteredCompanies(companies);
  };

  const selectClass =
    "w-full p-3 rounded-lg border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="w-full md:w-72 md:flex-none bg-white p-6 rounded-2xl shadow-md h-fit">
      <h2 className="text-center text-blue-900 text-xl font-bold mb-6 pb-3 border-b-2 border-slate-200">
        Filters
      </h2>

      {/* Company Name */}
      <div className="mb-5">
        <label className="block mb-2 font-semibold text-slate-700">
          Company Name
        </label>
        <select onChange={(e) => setSearch(e.target.value)} className={selectClass}>
          <option value="">All Companies</option>
          {companyNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* Industry */}
      <div className="mb-5">
        <label className="block mb-2 font-semibold text-slate-700">
          Industry
        </label>
        <select onChange={(e) => setIndustry(e.target.value)} className={selectClass}>
          <option value="">All Industries</option>
          {industries.map((industry) => (
            <option key={industry} value={industry}>
              {industry}
            </option>
          ))}
        </select>
      </div>

      {/* Country */}
      <div className="mb-6">
        <label className="block mb-2 font-semibold text-slate-700">
          Country
        </label>
        <select onChange={(e) => setCountry(e.target.value)} className={selectClass}>
          <option value="">All Countries</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={showAll}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors"
      >
        Show All
      </button>
    </div>
  );
}

export default FilterSidebar;