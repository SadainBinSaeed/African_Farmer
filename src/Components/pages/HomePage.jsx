// import React from 'react'
// import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa"

// export const HomePage = () => {
//     return (
//         <div className='max-w-[1200px] w-full mx-auto mt-20 text-center '>
//             <div><h2 className='text-center text-5xl font-semibold text-green-600'><span className='text-[80px] text-green-900 uppercase font-bold'>African</span><br />farmers market</h2></div>

//             <div className='mt-30 '>
//                 <p className='text-[30px]'>share us with others</p>
//             </div>

//             <div className='flex justify-center gap-5 m-10' >
//                 <div className='bg-blue-800 text-white h-10 w-10 flex justify-center items-center rounded-full cursor-pointer'><FaFacebookF /></div>
//                 <div className='bg-blue-500 text-white h-10 w-10 flex justify-center items-center rounded-full cursor-pointer'><FaTwitter /></div>
//                 <div className='bg-linear-to-b from-orange-200 via-pink-700 to-purple-950 text-white h-10 w-10 flex justify-center items-center rounded-full cursor-pointer'> <FaInstagram /></div>
//             </div>

//             <div className='flex justify-center items-center gap-5 mt-30'>
//                 <button className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[55px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition font-bold cursor-pointer">Sign in</button>

//                 <h4 className='uppercase text-[20px]' >or</h4>
//                 <button className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[55px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition font-bold cursor-pointer">Register</button>
//             </div>

//             <div className='mt-10'>
//                 <p className='text-green-900 text-[22px]'> What we offer</p>
//                 <h3 className='text-green-600 text-[22px] font-bold'>click here</h3>
//             </div>


//         </div>
//     )
// }


import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // ✅ navigation ke liye import

export const HomePage = () => {
  const navigate = useNavigate(); // ✅ hook initialize

  return (
    <div className="max-w-[1200px] w-full mx-auto mt-10 sm:mt-16 md:mt-20 text-center px-4">
      {/* Heading */}
      <div>
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold text-green-600 leading-snug">
          <span className="block text-5xl sm:text-6xl md:text-[80px] text-green-900 uppercase font-extrabold">
            African
          </span>
          farmers market
        </h2>
      </div>

      {/* Share section */}
      <div className="mt-10 sm:mt-14 md:mt-20">
        <p className="text-xl sm:text-2xl md:text-[30px] text-gray-800">
          Share us with others
        </p>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 sm:gap-8 md:gap-10 mt-8 sm:mt-10">
        <div className="bg-blue-800 text-white h-10 w-10 sm:h-12 sm:w-12 flex justify-center items-center rounded-full cursor-pointer hover:scale-110 transition duration-300">
          <FaFacebookF className="text-lg sm:text-xl" />
        </div>
        <div className="bg-blue-500 text-white h-10 w-10 sm:h-12 sm:w-12 flex justify-center items-center rounded-full cursor-pointer hover:scale-110 transition duration-300">
          <FaTwitter className="text-lg sm:text-xl" />
        </div>
        <div className="bg-gradient-to-b from-orange-400 via-pink-600 to-purple-900 text-white h-10 w-10 sm:h-12 sm:w-12 flex justify-center items-center rounded-full cursor-pointer hover:scale-110 transition duration-300">
          <FaInstagram className="text-lg sm:text-xl" />
        </div>
      </div>

      {/* Sign in / Register */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-8 mt-14 sm:mt-20">
        {/* ✅ Sign In Button → Goes to /login */}
        <button
          onClick={() => navigate("/login")}
          className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-base sm:text-lg md:text-xl rounded-lg h-[50px] w-[160px] sm:w-[180px] md:w-[200px] shadow-md hover:opacity-90 transition font-bold cursor-pointer"
        >
          Sign in
        </button>

        <h4 className="uppercase text-lg sm:text-xl font-semibold text-gray-700">
          or
        </h4>

        <button className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-base sm:text-lg md:text-xl rounded-lg h-[50px] w-[160px] sm:w-[180px] md:w-[200px] shadow-md hover:opacity-90 transition font-bold cursor-pointer" onClick={() => navigate("/hero")}>
          Register
        </button>

      </div>

      {/* Offer Section */}
      <div className="mt-10 sm:mt-14 md:mt-16">
        <p className="text-green-900 text-lg sm:text-xl md:text-2xl">
          What we offer
        </p>
        <h3 className="text-green-600 text-lg sm:text-xl md:text-2xl font-bold hover:underline cursor-pointer">
          Click here
        </h3>
      </div>
    </div>
  );
};
