import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <>
      <h2>{product.title}</h2>
      <img src={product.image} width={120} />
      <p>Price: {product.price}$</p>
      <p>Category: {product.category}</p>
      <p>{product.description}</p>
    </>
  );
}
