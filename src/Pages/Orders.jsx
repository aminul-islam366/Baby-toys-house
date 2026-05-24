import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Helmet } from "react-helmet-async";

const Orders = () => {
  const fakeOrders = [
    {
      id: 1,
      toy: "Cuddly Teddy Bear",
      status: "Delivered",
      date: "Oct 22, 2025",
    },
    {
      id: 2,
      toy: "Mini Fire Truck",
      status: "Processing",
      date: "Oct 24, 2025",
    },
  ];

  return (
    <div className="flex flex-col justify-between  min-h-screen bg-linear-to-r from-pink-50 to-blue-50">
      <Helmet>
        <title> Orders</title>
      </Helmet>
      <Header />
      <div className=" p-6">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          My Orders
        </h2>

        <div className="max-w-3xl mx-auto bg-white p-5 rounded-2xl shadow-lg">
          {fakeOrders.map((order) => (
            <div
              key={order.id}
              className="flex justify-between items-center border-b py-3 last:border-0"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {order.toy}
                </h3>
                <p className="text-gray-500 text-sm">
                  Order Date: {order.date}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  order.status === "Delivered"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {order.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Orders;
