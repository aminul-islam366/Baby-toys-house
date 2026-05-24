import React from "react";
import { FaLeaf, FaShippingFast, FaHeadset, FaShieldAlt } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <section className="bg-linear-to-r from-pink-50 via-yellow-50 to-blue-50 py-14">
      <div className="max-w-6xl mx-auto text-center px-5">
        <h2 className="text-4xl font-bold text-pink-600 mb-10">
          Why Choose <span className="text-blue-500">Us?</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300">
            <h2 className="flex gap-4 items-center text-lg font-semibold">
              100% Safe & Non-Toxic{" "}
              <FaShieldAlt className="text-4xl text-pink-500 mb-3" />{" "}
            </h2>
            <p>
              All our toys are made with certified child-safe and non-toxic
              materials. Your baby’s safety is our top priority!
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300">
            <h2 className="flex gap-4 items-center text-lg font-semibold">
              100% Safe & Non-Toxic{" "}
              <FaLeaf className="text-4xl text-pink-500 mb-3" />{" "}
            </h2>
            <p>
              All our toys are made with certified child-safe and non-toxic
              materials. Your baby’s safety is our top priority!
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300">
            <h2 className="flex gap-4 items-center text-lg font-semibold">
              100% Safe & Non-Toxic{" "}
              <FaHeadset className="text-4xl text-pink-500 mb-3" />{" "}
            </h2>
            <p>
              All our toys are made with certified child-safe and non-toxic
              materials. Your baby’s safety is our top priority!
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300">
            <h2 className="flex gap-4 items-center text-lg font-semibold">
              100% Safe & Non-Toxic{" "}
              <FaShippingFast className="text-4xl text-pink-500 mb-3" />{" "}
            </h2>
            <p>
              All our toys are made with certified child-safe and non-toxic
              materials. Your baby’s safety is our top priority!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
