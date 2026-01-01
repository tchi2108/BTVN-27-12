import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <>
      <h2>Product List</h2>
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", marginBottom: 10 }}>
          <h4>{p.title}</h4>
          <p>{p.price}$</p>
          <Button onClick={() => navigate(`/products/${p.id}`)}>Xem</Button>
          <Button color="error" onClick={() => handleDelete(p.id)}>
            Xóa
          </Button>
        </div>
      ))}
    </>
  );
}
