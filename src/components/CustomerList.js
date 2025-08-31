import React from "react";
import "./CustomerList.css";

function CustomerList({ customers }) {
  return (
    <ul className="customer-list">
      {customers.map((c) => (
        <li key={c.id}>{c.name}</li>
      ))}
    </ul>
  );
}

export default CustomerList;
