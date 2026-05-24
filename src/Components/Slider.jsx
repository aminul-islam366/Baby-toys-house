import React, { useContext, useEffect, useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { AuthContext } from "../Providers/AuthContext/AuthContext";
import Loader from "./Loader";

const Slider = () => {
  const { loading } = useContext(AuthContext);
  const [slideItems, setSlideItems] = useState([]);
  useEffect(() => {
    fetch("/sliderData.json")
      .then((res) => res.json())
      .then((data) => {
        setSlideItems(data);
      });
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="slider-container w-11/12 mx-auto text-black py-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center py-5 mb-8">
            New Arrival Baby Toys
          </h1>
          <Swiper
            className="h-150"
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
          >
            {slideItems.map((item) => (
              <SwiperSlide
                key={item.toyId}
                className="relative rounded-2xl overflow-hidden shadow-lg"
              >
                <img
                  className="w-full h-150 object-cover rounded-2xl"
                  src={item.pictureURL}
                  alt={item.toyName}
                />

                <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-black/80 via-black/40 to-transparent text-white p-6 flex flex-col items-center">
                  <h2 className="font-bold text-lg md:text-2xl mb-1">
                    {item.toyName}
                  </h2>
                  <h3 className="text-sm md:text-base mb-1">
                    {item.subCategory}
                  </h3>
                  <div className="flex gap-4 text-sm md:text-base">
                    <span>Price: ${item.price}</span>
                    <span>⭐ {item.rating}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </>
  );
};

export default Slider;
