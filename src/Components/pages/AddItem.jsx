// import React, { useState } from "react";

// const AddItem = () => {
//   const [selected, setSelected] = useState(null);

//   const handleSelect = (item) => {
//     setSelected(item);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 py-6">
//       {/* Header */}
//       <h2 className="text-lg font-semibold mb-4">Add Item</h2>

//       {/* Selection Info */}
//       <div className="flex justify-between w-full max-w-md mb-4">
//         <p className="font-medium text-gray-700">Select item</p>
//         <p className="text-green-700 font-medium">
//           {selected ? selected : "Nothing selected"}
//         </p>
//       </div>

//       {/* Item Options */}
//       <div className="grid grid-cols-2 gap-4 w-full max-w-md mb-6">
//         {/* Awassi */}
//         <div
//           onClick={() => handleSelect("Awassi")}
//           className={`border rounded-xl p-3 bg-white shadow-sm cursor-pointer hover:shadow-md ${
//             selected === "Awassi" ? "border-green-700" : "border-gray-300"
//           }`}
//         >
//           <img
//             src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Awassi_ramh.jpg"
//             alt="Awassi"
//             className="w-full h-40 object-cover rounded-lg"
//           />
//           <div className="flex justify-between items-center mt-2">
//             <p className="font-semibold text-gray-700">Awassi</p>
//             <div
//               className={`w-5 h-5 border-2 rounded-full ${
//                 selected === "Awassi"
//                   ? "border-green-700 bg-green-700"
//                   : "border-gray-400"
//               }`}
//             ></div>
//           </div>
//         </div>

//         {/* Merino */}
//         <div
//           onClick={() => handleSelect("Merino")}
//           className={`border rounded-xl p-3 bg-white shadow-sm cursor-pointer hover:shadow-md ${
//             selected === "Merino" ? "border-green-700" : "border-gray-300"
//           }`}
//         >
//           <img
//             src="https://upload.wikimedia.org/wikipedia/commons/8/85/Merino_ram.JPG"
//             alt="Merino"
//             className="w-full h-40 object-cover rounded-lg"
//           />
//           <div className="flex justify-between items-center mt-2">
//             <p className="font-semibold text-gray-700">Merino</p>
//             <div
//               className={`w-5 h-5 border-2 rounded-full ${
//                 selected === "Merino"
//                   ? "border-green-700 bg-green-700"
//                   : "border-gray-400"
//               }`}
//             ></div>
//           </div>
//         </div>
//       </div>

//       {/* Quantity */}
//       <div className="w-full max-w-md mb-4">
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           Quantity owned
//         </label>
//         <input
//           type="number"
//           className="w-full border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-600"
//           placeholder="Enter quantity"
//         />
//       </div>

//       {/* Selling Price */}
//       <div className="w-full max-w-md mb-6">
//         <label className="block text-sm font-medium text-gray-700 mb-1">
//           Selling price
//         </label>
//         <input
//           type="number"
//           className="w-full border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-600"
//           placeholder="Enter price"
//         />
//       </div>

//       {/* Add Item Button */}
//       <button className="w-full max-w-md bg-green-700 hover:bg-green-800 text-white py-3 rounded-md text-lg font-semibold transition">
//         ADD ITEM
//       </button>
//     </div>
//   );
// };

// export default AddItem;





import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
// import Sheep1 from ""
// import Sheep2 from ""
// import Sheep3 from ""

const AddItem = () => {
  const [selected, setSelected] = useState(null);

  const items = [
    {
      name: "Awassi",
      img: "../src/assets/images/sheepsec1.jpg",
    },
    {
      name: "Merino",
      img: "../src/assets/images/sheepsec2.jpg",
    },
    {
      name: "Dorper",
      img: "../src/assets/images/sheepsec3.jpg",
    },
  ];

  const handleSelect = (name) => {
    setSelected(name);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 py-6">
      {/* Header */}
      <h2 className="text-lg font-semibold mb-4">Add Item</h2>

      {/* Selection Info */}
      <div className="flex justify-between w-full max-w-md mb-4">
        <p className="font-medium text-gray-700">Select item</p>
        <p className="text-green-700 font-medium">
          {selected ? selected : "Nothing selected"}
        </p>
      </div>

      {/* Swiper Slider */}
      <div className="w-full max-w-md mb-8">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={2.2}
          className="pb-6"
        >
          {items.map((item, i) => (
            <SwiperSlide key={i}>
              <div
                onClick={() => handleSelect(item.name)}
                className={`border rounded-xl p-3 bg-white shadow-sm cursor-pointer hover:shadow-md transition-all ${
                  selected === item.name
                    ? "border-green-700"
                    : "border-gray-300"
                }`}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-40 object-cover rounded-lg"
                />
                <div className="flex justify-between items-center mt-2">
                  <p className="font-semibold text-gray-700">{item.name}</p>
                  <div
                    className={`w-5 h-5 border-2 rounded-full ${
                      selected === item.name
                        ? "border-green-700 bg-green-700"
                        : "border-gray-400"
                    }`}
                  ></div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Quantity */}
      <div className="w-full max-w-md mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Quantity owned
        </label>
        <input
          type="number"
          className="w-full border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          placeholder="Enter quantity"
        />
      </div>

      {/* Selling Price */}
      <div className="w-full max-w-md mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Selling price
        </label>
        <input
          type="number"
          className="w-full border border-gray-400 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          placeholder="Enter price"
        />
      </div>

      {/* Add Item Button */}
      <button className="w-full max-w-md bg-green-700 hover:bg-green-800 text-white py-3 rounded-md text-lg font-semibold transition">
        ADD ITEM
      </button>
    </div>
  );
};

export default AddItem;
