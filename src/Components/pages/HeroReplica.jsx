import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { Link } from "react-router-dom"; // 👈 add this line

import ChickenSlider from "../../assets/images/chickens.jpg";
import CowSlider from "../../assets/images/cow.jpg";
import VegSlider from "../../assets/images/veg.jpg";
import SheepShop from "../../assets/images/sheep.jpg";
import ChickenShop from "../../assets/images/chicken.jpg";
import GoatShop from "../../assets/images/goat.jpg";
import CowPro1 from "../../assets/images/cowPro1.jpg";
import CowPro2 from "../../assets/images/cowPro2.jpg";
import CowPro3 from "../../assets/images/cowPro3.jpg";
import { FaSearch, FaCartPlus, FaHome, FaShoppingBasket, FaUser } from "react-icons/fa";

export const HeroReplica = () => {
  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 py-6 bg-gray-100">
      {/* 🔍 Search Bar */}
      <div className="mb-6 flex w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none">
        <FaSearch className="text-[25px] text-gray-400 " />
        <input
          type="text"
          placeholder="Search products"
          className="w-full pl-4 outline-none focus:outline-none focus:ring-0"
        />
      </div>

      {/* 🐓 Image Slider */}
      <Swiper modules={[Pagination]} pagination={{ clickable: true }} className="rounded-lg mb-8">
        <SwiperSlide>
          <img src={ChickenSlider} alt="Farm Chickens" className="w-full h-[400px] object-cover rounded-lg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={CowSlider} alt="African Goats" className="w-full h-[400px] object-cover rounded-lg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={VegSlider} alt="Cows on field" className="w-full h-[400px] object-cover rounded-lg" />
        </SwiperSlide>
      </Swiper>

      {/* 🐑 Shop Categories */}
      <h2 className="text-lg font-semibold text-green-800 mb-4">Shop Categories</h2>
      <Swiper spaceBetween={15} slidesPerView={2.5} className="mb-10">
        {/* 🐑 Sheep Category with Link */}
        <SwiperSlide>
          <Link to="/sheep">
            <div className="p-4 bg-white shadow rounded-lg text-center cursor-pointer ">
              <img src={SheepShop} alt="sheep" className="rounded-lg mb-2" />
            </div>
          </Link>
        </SwiperSlide>

        <SwiperSlide>
          <div className="p-4 bg-white shadow rounded-lg text-center">
            <img src={ChickenShop} alt="chicken" className="rounded-lg mb-2" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="p-4 bg-white shadow rounded-lg text-center">
            <img src={GoatShop} alt="goat" className="rounded-lg h-[280px] mb-2 " />
          </div>
        </SwiperSlide>
      </Swiper>

      {/* 🐄 New Products */}
      <h2 className="text-lg font-semibold text-green-800 mb-4">New Products</h2>
      <Swiper spaceBetween={15} slidesPerView={2.5}>
        <SwiperSlide>
          <div className="p-4 bg-white shadow rounded-lg text-center ">
            <img src={CowPro1} alt="cow1" className="rounded-lg h-[280px] mb-2" />
            <p className="mt-8">Hereford</p>
            <button className="bg-green-900 text-white mt-5 h-12 w-40 rounded-[10px] flex justify-center items-center mx-auto gap-4">
              <FaCartPlus size={20} /> buy now
            </button>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="p-4 bg-white shadow rounded-lg text-center">
            <img src={CowPro2} alt="cow2" className="rounded-lg mb-2" />
            <p className="mt-8">Braford</p>
            <button className="bg-green-900 text-white mt-5 h-12 w-40 rounded-[10px] flex justify-center items-center mx-auto gap-4">
              <FaCartPlus size={20} /> buy now
            </button>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="p-4 bg-white shadow rounded-lg text-center">
            <img src={CowPro3} alt="cow3" className="rounded-lg mb-2" />
            <p className="mt-8">Hereford</p>
            <button className="bg-green-900 text-white mt-5 h-12 w-40 rounded-[10px] flex justify-center items-center mx-auto gap-4">
              <FaCartPlus size={20} /> buy now
            </button>
          </div>
        </SwiperSlide>
      </Swiper>

      <h2 className="text-lg font-semibold text-green-800 mt-35">View Service Partner</h2>

      <div>
        <div className="bg-white py-30 rounded-[10px] text-center mt-10 ">
          <h2 className="text-[40px] bg-white text-green-800 py-4 rounded-[12px] border-4 border-green-900 font-bold px-12 inline-block">
            AVBOB
          </h2>
        </div>
      </div>

      <div className="flex justify-around gap-70 border-t border-gray-200 py-3 px-4">
        {/* Delivery Queue (active tab) */}
        <div className="flex flex-col items-center text-green-800 ">
          <svg
            className="w-5 h-5 mb-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M3 3h18l-1 13H4L3 3z" />
            <path d="M16 21a1 1 0 100-2 1 1 0 000 2zm-8 0a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
          <span className="text-xs">Delivery Queue</span>
        </div>
      
        {/* Inventory */}
        <Link to="/additem" className="flex flex-col items-center text-gray-500">
          <svg
            className="w-5 h-5 mb-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="text-xs">Inventory</span>
        </Link>
      
        {/* Profile */}
        <Link to="/profile" className="flex flex-col items-center text-gray-500">
          <svg
            className="w-5 h-5 mb-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zM4 22c0-2.7 3.6-4 8-4s8 1.3 8 4" />
          </svg>
          <span className="text-xs">Profile</span>
        </Link>
      </div>
      
    </div>
  );
};
