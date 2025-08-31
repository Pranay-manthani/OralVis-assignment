import React from "react";
import "./AddressList.css";

function AddressList({ addresses }) {
  return (
    <ul className="address-list">
      {addresses.map((a) => (
        <li key={a.id}>{a.text}</li>
      ))}
    </ul>
  );
}

export default AddressList;
