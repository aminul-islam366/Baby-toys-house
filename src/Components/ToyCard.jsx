import React from "react";
import { Link } from "react-router-dom";

const ToyCard = ({ toy }) => {
  const { toyName, toyId, price, rating, pictureURL, subCategory } = toy;

  return (
    <div className="w-full">
      <div className="card hover:-translate-y-1 transition-all duration-200 hovr:scale-[1.1]">
        <div className="card bg-base-100 shadow-sm">
          <figure>
            <img
              className="w-full h-[300px] object-cover"
              src={pictureURL}
              alt={toyName}
            />
          </figure>
          <div className="card-body">
            <h2 className="text-xl font-semibold mt-3">{toyName}</h2>
            <p className="text-gray-600 text-sm mt-1">{subCategory}</p>
            <div className="flex justify-between">
              <p className="text-pink-600 font-bold mt-2">${price}</p>
              <p className="text-sm mt-1 text-right">⭐ {rating}</p>
            </div>
            <div className="mx-auto">
              <Link to={`/product/${toyId}`} className="btn btn-primary">
                View More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
