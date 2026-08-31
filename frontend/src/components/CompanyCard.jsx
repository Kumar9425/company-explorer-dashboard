function CompanyCard({ company }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
      <h2 className="text-blue-600 text-xl font-bold mb-4">
        {company.companyName}
      </h2>

      <p className="mb-1 text-slate-700">
        <span className="font-semibold text-slate-900">Industry:</span>{" "}
        {company.industry}
      </p>

      <p className="mb-1 text-slate-700">
        <span className="font-semibold text-slate-900">Employees:</span>{" "}
        {company.employees?.toLocaleString()}
      </p>

      <p className="mb-1 text-slate-700">
        <span className="font-semibold text-slate-900">Country:</span>{" "}
        {company.country}
      </p>

      <p className="text-slate-700">
        <span className="font-semibold text-slate-900">City:</span>{" "}
        {company.city}
      </p>
    </div>
  );
}

export default CompanyCard;