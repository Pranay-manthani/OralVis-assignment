import React, { useState } from "react";
import "./AddressForm.css";

function AddressForm({ addresses, setAddresses }) {
  const [address, setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (address.trim() === "") return;
    setAddresses([...addresses, { id: Date.now(), text: address }]);
    setAddress("");
  };

  return (
    <form className="address-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddressForm;
