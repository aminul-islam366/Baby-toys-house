import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#1e9600] via-[#fff200] to-[#ff0000] text-white text-center px-6">
      <Helmet>
        <title>Baby Toys | Error 404</title>
      </Helmet>
      <h1>Welcome to Baby Toys</h1>
      <h1 className=" text-7xl lg:text-[250px] font-extrabold mb-4">404</h1>
      <h2 className="text-3xl font-semibold mb-2">Oops! Page Not Found</h2>
      <p className="text-lg mb-6 max-w-md mx-auto">
        Looks like the toy you’re looking for rolled away! Don’t worry — let’s
        get you back to the fun zone.
      </p>

      <Link
        to="/"
        className="btn bg-white text-pink-600 border-none hover:bg-pink-100 font-semibold text-lg rounded-full shadow-md transition-all duration-300"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
