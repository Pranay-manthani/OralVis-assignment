import React, { useState } from "react";
import Navbar from "./components/Navbar";
import CustomerList from "./components/CustomerList";
import CustomerForm from "./components/CustomerForm";
import AddressList from "./components/AddressList";
import AddressForm from './components/AddressForm';

function App() {
  const [customers, setCustomers] = useState([]);
  const [addresses, setAddresses] = useState([]);

  return (
    <div className="app-container">
      <Navbar />
      <div className="content">
        <div className="section">
          <h2>Customers</h2>
          <CustomerForm customers={customers} setCustomers={setCustomers} />
          <CustomerList customers={customers} />
        </div>
        <div className="section">
          <h2>Addresses</h2>
          <AddressForm addresses={addresses} setAddresses={setAddresses} />
          <AddressList addresses={addresses} />
        </div>
      </div>
    </div>
  );
}

export default App;
