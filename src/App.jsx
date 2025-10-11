// import React from "react";
// import "./App.css";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import { AccountType } from "./Components/AccountType";
// import { Login } from "./Components/Login";
// import { HomePage } from "./Components/pages/HomePage";
// import { HeroReplica } from "./Components/pages/HeroReplica";
// import { SheepSection } from "./Components/pages/SheepSection";
// import ProfilePage from "./Components/pages/ProfilePage";
// import QuotationRequest from "./Components/QuotationRequest"; // 👈 Import kiya
// import AddItem from "./Components/pages/AddItem";
// import DeliveryQueue from "./Components/DeliveryQueue";

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         {/* ✅ Default Route → AccountType + QuotationRequest ek sath */}
//         <Route
//           path="/"
//           element={
//             <div>
//               <AccountType />
//               <QuotationRequest /> {/* 👈 yeh AccountType ke neche show hoga */}
//               <DeliveryQueue/>
//             </div>
//           }
//         />

//         {/* Login Page */}
//         <Route path="/login" element={<Login />} />

//         {/* Home Page */}
//         <Route path="/home" element={<HomePage />} />

//         {/* HeroReplica Page */}
//         <Route path="/hero" element={<HeroReplica />} />

//         {/* Sheep Category Page */}
//         <Route path="/sheep" element={<SheepSection />} />

//         {/* Profile Page */}
//         <Route path="/profile" element={<ProfilePage />} />

//           <Route path="/additem" element={<AddItem/>} />

//       </Routes>
//     </Router>
//   );
// };

// export default App;

import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AccountType } from "./Components/AccountType";
import { Login } from "./Components/Login";
import { HomePage } from "./Components/pages/HomePage";
import { HeroReplica } from "./Components/pages/HeroReplica";
import { SheepSection } from "./Components/pages/SheepSection";
import ProfilePage from "./Components/pages/ProfilePage";
import QuotationRequest from "./Components/QuotationRequest";
import AddItem from "./Components/pages/AddItem";
import DeliveryQueue from "./Components/DeliveryQueue";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* ✅ Default Route → Account Type */}
        <Route path="/" element={<AccountType />} />

        {/* ✅ Login Page */}
        <Route path="/login" element={<Login />} />

        {/* ✅ Client → HeroReplica */}
        <Route path="/hero" element={<HeroReplica />} />

        {/* ✅ Supplier → Quotation Request */}
        <Route path="/quotation" element={<QuotationRequest />} />

        {/* ✅ Delivery → Delivery Queue */}
        <Route path="/delivery" element={<DeliveryQueue />} />

        {/* ✅ Home Page */}
        <Route path="/home" element={<HomePage />} />

        {/* ✅ Sheep Category */}
        <Route path="/sheep" element={<SheepSection />} />

        {/* ✅ Profile Page */}
        <Route path="/profile" element={<ProfilePage />} />

        {/* ✅ Add Item Page */}
        <Route path="/additem" element={<AddItem />} />
      </Routes>
    </Router>
  );
};

export default App;
