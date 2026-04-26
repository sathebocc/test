import React, { useEffect, useState } from "react";
import ProductTable from "./ProductTable";
import DurationSelector from "./DurationSelector";
import { Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import BasicDateRangePicker from "./DateRange";
import { Sidebar } from "react-pro-sidebar";




function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/products/")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React + Django Demos</h1>
      {/* <Sidebar /> */}
      <ProductTable />
      <DurationSelector />
      <BasicDateRangePicker />
      <Link to="/id1">Go to ID1</Link>


{/* 
      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price}</p>
        </div>
      ))} */}
    </div>
  );
}

export default Home;