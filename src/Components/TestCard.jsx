import React, { use } from "react";

const TestCard = ({ dataLoaded }) => {
  const userReviews = use(dataLoaded);

  return (
    <div className=" mx-auto w-11/12 lg:w-10/12 py-5">
      <h2 className="text-4xl text-center text-blue-700 mb-4 font-semibold border-b border-b-base-200 p-5 ">
        {" "}
        Our Customer reviews
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {userReviews.map((item) => (
          <div
            key={item.id}
            className="p-5 bg-pink-50 rounded-xl shadow hover:shadow-lg transition flex flex-col md:flex-row gap-5"
          >
            <img
              className="w-16 h-16 rounded-full object-cover aspect-square shadow"
              src="https://cdn.pixabay.com/photo/2018/04/18/18/56/user-3331256_1280.png"
              alt=""
            />
            <div>
              <div className="font-semibold">{item.name}</div>

              <i className="text-gray-500 mb-3">{item.message}</i>
              <div className="flex items-center gap-3">
                <div className="text-yellow-400">
                  {"⭐".repeat(item.rating)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestCard;
