import React, { useContext } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import Loader from "../Components/Loader";

const DetailsPage = () => {
  const { loading } = useContext(AuthContext);
  const toys = useLoaderData();
  const { id } = useParams();
  const toy = toys.find((item) => item.toyId == id);
  const {
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    description,
    pictureURL,
    subCategory,
    availableQuantity,
  } = toy;

  const tryNowAToy = (e) => {
    e.preventDefault();
    e.target.reset();
    toast.success("Order Done Successfully !");
  };
  return (
    <div className="flex flex-col justify-between min-h-screen bg-linear-to-r from-[#1e9600] via-[#fff200] to-[#ff0000]">
      <Helmet>
        <title>{toyName} </title>
      </Helmet>
      <Header />
      {loading ? (
        <Loader />
      ) : (
        <div className="details w-11/12 mx-auto space-y-10 py-10">
          <div className="grid grid-cols-12 gap-10">
            <div className="image col-span-10 lg:col-span-4 shadow cursor-pointer hover:shadow-lg rounded-lg">
              <img
                className="p-4 w-full h-full object-cover rounded-xl"
                src={pictureURL}
                alt={toyName}
              />
            </div>
            <div className="detail col-span-10 lg:col-span-8 space-y-4 px-2">
              <h2 className="text-2xl font-bold">{toyName}</h2>
              <p>
                <strong>Price:</strong> ${price}
              </p>
              <div className="buttons">
                <button className="btn sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">
                  Add to cart
                </button>
                <button className="ml-5 btn sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">
                  Buy it now
                </button>
              </div>
              <div className="info space-y-1">
                <p>
                  <strong>Seller:</strong> {sellerName}
                </p>
                <p>
                  <strong>Email:</strong> {sellerEmail}
                </p>

                <p>
                  <strong>Rating:</strong> ⭐ {rating}
                </p>
                <p>
                  <strong>Available:</strong> {availableQuantity} pcs
                </p>
                <p>
                  <strong>Category</strong> {subCategory}
                </p>
              </div>
              <p className=" text-gray-700">{description}</p>
            </div>
          </div>
          <div className="comment-section">
            <div className="card-body max-w-[800px] mx-auto rounded-2xl border border-gray-100">
              <form onSubmit={tryNowAToy}>
                <fieldset className="fieldset flex flex-col justify-center items-center">
                  <label className="label">Name</label>
                  <input
                    type="name"
                    className="input w-1/2"
                    name="name"
                    placeholder="Your Name"
                    required
                  />

                  <label className="label">Email</label>
                  <input
                    className="input w-1/2"
                    name="email"
                    placeholder="Your Email"
                  />

                  <button className="btn btn-outline mt-4 w-1/2">
                    Try Now
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default DetailsPage;
