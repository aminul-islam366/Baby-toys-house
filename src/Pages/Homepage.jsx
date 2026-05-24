import React, { useContext } from "react";
// import Slider from "../Components/Slider";
import { useLoaderData } from "react-router-dom";
import ToyCard from "../Components/ToyCard";
import { Helmet } from "react-helmet-async";
import Testmonial from "../Components/Testmonial";
import Slider from "../Components/Slider";
import WhyChooseUs from "../Components/WhyChooseUs";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import Loader from "../Components/Loader";

const Homepage = () => {
  const toysData = useLoaderData();
  const { loading } = useContext(AuthContext);

  return loading ? (
    <Loader />
  ) : (
    <div className="bg-linear-to-r from-[#1e9600] via-[#fff200] to-[#ff0000]">
      <Helmet>
        <title> baby-toys-house || Home </title>
      </Helmet>
      <Slider />
      <section className="w-11/12 mx-auto py-5  px-4">
        <h1 className="font-semibold text-5xl text-center text-white  mb-10">
          Our Most Popular Toys
        </h1>
        <div className="mainSection grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ">
          {toysData.map((toy) => (
            <ToyCard key={toy.toyId} toy={toy}></ToyCard>
          ))}
        </div>
      </section>
      <div className="testmonial">
        <Testmonial />
      </div>
      <div>
        <WhyChooseUs />
      </div>
    </div>
  );
};

export default Homepage;
