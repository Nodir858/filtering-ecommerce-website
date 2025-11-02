import { Link } from "react-router";

import React from "react";

interface BookCardProps {
  id: string;
  title: string;
  image: string;
  price: number;
}

export const BookCard: React.FC<BookCardProps> = ({
  id,
  title,
  image,
  price,
}) => {
  return (
    <div className="border p-4 rounded">
      <Link to={`/product/${id}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-32 object-cover mb-2"
        />
        <h2>{title}</h2>
        <p>${price}</p>
      </Link>
      
    </div>
  );
};
