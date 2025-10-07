// import React from 'react'

// export const AccountType = () => {
//     return (
//         <div className='max-w-[1200px] w-[100%] mx-auto'>
//             <h1 className='uppercase text-green-800 text-6xl pb-32'>Select an account type</h1>

//             <div className='flex items-center pb-16'>
//                 <div className='w-5 h-5 border-2 border-black flex justify-center items-center hover:border-2 hover:border-blue-500 hover:text-blue-500 cursor-pointer'>?</div>
//                 <div><h2 className='text-3xl flex items-center justify-center pl-10'>Client</h2></div>
//             </div>

//             <div className='flex items-center pb-16'>
//                 <div className='w-5 h-5 border-2 border-black flex justify-center items-center hover:border-2 hover:border-blue-500 hover:text-blue-500 cursor-pointer'>?</div>
//                 <div><h2 className='text-3xl flex items-center justify-center pl-10'>Supplier</h2></div>
//             </div>

//             <div className='flex items-center pb-16'>
//                 <div className='w-5 h-5 border-2 border-black flex justify-center items-center hover:border-2 hover:border-blue-500 hover:text-blue-500 cursor-pointer'>?</div>
//                 <div><h2 className='text-3xl flex items-center justify-center pl-10'>Delivery</h2></div>
//             </div>

//             <div className='flex items-center'>
//                 <div className='w-5 h-5 border-2 border-black flex justify-center items-center hover:border-2 hover:border-blue-500 hover:text-blue-500 cursor-pointer'>?</div>
//                 <div><h2 className='text-3xl flex items-center justify-center pl-10'>Avbob</h2></div>
//             </div>

//             <div className='mt-32'>
//                 <button className='bg-linear-to-t from-green-500 to-green-800 text-white uppercase text-[24px] rounded-[8px] h-[50px] w-[200px]'>Back</button>
//                 <button className='bg-linear-to-t from-green-500 to-green-800 text-white uppercase text-[24px] rounded-[8px] h-[50px] w-[200px] ml-4'>next</button>

//             </div>

//         </div>
//     )
// }





// import React from "react";
// import { Link } from 'react-router-dom';

// export const AccountType = () => {
//     const accountTypes = ["Client", "Supplier", "Delivery", "Avbob"];

//     return (
//         <div className="max-w-[1200px] w-full mx-auto px-4 py-16">
           
//             <h1 className="uppercase text-green-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center pb-16 sm:pb-24">
//                 Select an account type
//             </h1>

//             <div className="flex flex-col  gap-10 sm:gap-12 md:gap-16">
//                 {accountTypes.map((type, index) => (
//                     <div
//                         key={index}
//                         className="flex items-center justify-start sm:justify-center"
//                     >
//                         <div className="w-6 h-6 sm:w-7 sm:h-7 border-2 border-black flex justify-center items-center hover:border-blue-500 hover:text-blue-500 cursor-pointer transition-all duration-300">
//                             ?
//                         </div>
//                         <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium pl-6 sm:pl-10">
//                             {type}
//                         </h2>
//                     </div>
//                 ))}
//             </div>

//             <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 mt-20 sm:mt-32">
                
//                 <button className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[50px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition cursor-pointer">Back</button>
                                
//                 <Link>
//                    <button className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[50px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition cursor-pointer">Next</button>
//                 </Link>
                
//             </div>
//         </div>
//     );
// };




// import React from "react";

// export const AccountType = () => {
//   const accountTypes = ["Client", "Supplier", "Delivery", "Avbob"];

//   return (
//     <div className="max-w-[1200px] w-full mx-auto px-4 py-16">
//       {/* Heading */}
//       <h1 className="uppercase text-green-800 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center pb-16 sm:pb-24">
//         Select an account type
//       </h1>

//       {/* Account Type Options */}
//       <div className="flex flex-col gap-10 sm:gap-12 md:gap-16">
//         {accountTypes.map((type, index) => (
//           <div
//             key={index}
//             className="flex items-center justify-start sm:justify-center"
//           >
//             <div className="w-6 h-6 sm:w-7 sm:h-7 border-2 border-black flex justify-center items-center hover:border-blue-500 hover:text-blue-500 cursor-pointer transition-all duration-300">
//               ?
//             </div>
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium pl-6 sm:pl-10">
//               {type}
//             </h2>
//           </div>
//         ))}
//       </div>

//       {/* Buttons */}
//       <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 mt-20 sm:mt-32">
//         {/* Back Button */}
//         <button
//           className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[50px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition cursor-pointer"
//           onClick={() => navigate(-1)}
//         >
//           Back
//         </button>

//         {/* Next Button (Navigates to HomePage) */}
    
//           <button className="bg-gradient-to-t from-green-500 to-green-800 text-white uppercase text-lg sm:text-xl rounded-lg h-[50px] w-[180px] sm:w-[200px] shadow-md hover:opacity-90 transition cursor-pointer">Next </button>
    

//       </div>
//     </div>
//   );
// };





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
            <div className="w-6 h-6 sm:w-7 sm:h-7 border-2 border-black flex justify-center items-center hover:border-blue-500 hover:text-blue-500 cursor-pointer transition-all duration-300">
              ?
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
