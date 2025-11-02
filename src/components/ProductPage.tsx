import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  images: string[];
}

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) {
      axios
        .get<Product>(`https://dummyjson.com/products/${id}`)
        .then((response) => {
          setProduct(response.data);
        })
        .catch((error) => {
          console.error(`Error fetching product data: ${error}`);
        });
    }
  }, [id]);

  if (!product) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="w-[60%] p-5 ">
      <img
        src={product.images[0]}
        alt={product.title}
        className="w-1/2 h-auto mb-5"
      />
      <h1 className="text-2xl font-bold mb-5">{product.title}</h1>
      <p className="mb-5">{product.description}</p>
      <div className="flex w-1/3 justify-between">
        <p>Price: ${product.price}</p>
        <p>Rating: {product.rating}</p>
      </div>
    </div>
  );
};

export default ProductPage;
