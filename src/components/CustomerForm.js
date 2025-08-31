import React, { useState } from "react";
import "./CustomerForm.css";

function CustomerForm({ customers, setCustomers }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "") return;
    setCustomers([...customers, { id: Date.now(), name }]);
    setName("");
  };

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter customer name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default CustomerForm;
