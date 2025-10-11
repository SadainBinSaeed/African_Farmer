import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ navigation ke liye import

export const AccountType = () => {
  const accountTypes = ["Client", "Supplier", "Delivery", "Avbob"];
  const navigate = useNavigate(); // ✅ navigate function

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 py-16">
      {/* Heading */}
      <h1 className="uppercase text-green-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center pb-16 sm:pb-24">
        Select an account type
      </h1>

      {/* Account Type Options */}
      <div className="flex flex-col gap-10 sm:gap-12 md:gap-16">
        {accountTypes.map((type, index) => (
          <div
            key={index}
            className="flex items-center justify-start sm:justify-center"
          >
            <div className=" border-2 border-black flex justify-center items-center hover:border-blue-500 hover:text-blue-500  transition-all duration-300">
              <input type="checkbox" className="w-6 h-6 cursor-pointer"/>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium pl-6 sm:pl-10">
              {type}
            </h2>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 mt-20 sm:mt-32">
        {/* Back Button */}
        <button
          className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[50px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition cursor-pointer"
          onClick={() => navigate(-1)}
        >
          Back
        </button>

        {/* ✅ Next Button → goes to Login page */}
        <button
          className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[50px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition cursor-pointer"
          onClick={() => navigate("/home")}
        >
          Next
        </button>
      </div>
    </div>
  );
};
