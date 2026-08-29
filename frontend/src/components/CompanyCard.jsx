function CompanyCard({ company }) {
  return (
    <div
      style={{
        minWidth: "250px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <h2>{company.companyName}</h2>

      <p>
        <strong>Industry:</strong> {company.industry}
      </p>

      <p>
        <strong>Employees:</strong> {company.employees}
      </p>

      <p>
        <strong>Country:</strong> {company.country}
      </p>

      <p>
        <strong>City:</strong> {company.city}
      </p>
    </div>
  );
}

export default CompanyCard;