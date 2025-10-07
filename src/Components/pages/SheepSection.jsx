import React from 'react'
import { FaSearch } from 'react-icons/fa'
import Sheep1 from "../../assets/images/sheepsec1.jpg"
import Sheep2 from "../../assets/images/sheepsec2.jpg"
import Sheep3 from "../../assets/images/sheepsec3.jpg"
import { FaCartPlus, FaHome, FaShoppingBasket, FaUser } from 'react-icons/fa'
import { Link } from "react-router-dom";

export const SheepSection = () => {
    return (
        <div className="max-w-[1200px] w-full mx-auto px-4 py-6 bg-gray-100">
            <h1 className='text-center pb-10 text-[26px]'>Sheep</h1>
            <div className="mb-6 flex w-full p-3 rounded-lg border border-gray-300 shadow-sm focus:outline-none" >
                <FaSearch className="text-[25px] text-gray-400 " />
                <input
                    type="text"
                    placeholder="Search products"
                    className="w-full pl-4  outline-none focus:outline-none focus:ring-0"
                />
            </div>
            <div>
                <div className="p-4 bg-white shadow rounded-lg text-center">
                    <img src={Sheep1} alt="" className="rounded-lg w-full h-[550px] mb-2 "/>
                    <p className='text-start text-[20px]'>Awassi</p>
                    <div className='flex justify-evenly border-t-1 border-gray-400 mt-10 pt-5'>
                        <div className='bg-gray-200 w-42 h-12 flex justify-center items-center rounded-[10px]'><FaCartPlus size={25}/></div>
                        <div><button className='bg-green-800 w-42 h-12 rounded-[10px] text-white'>Buy Now</button> </div>
                    </div>
                </div>
            </div>
            
             <div>
                <div className="p-4 bg-white shadow rounded-lg text-center">
                    <img src={Sheep2} alt="" className="rounded-lg w-full h-[550px] mb-2 "/>
                    <p className='text-start text-[20px]'>Merino</p>
                    <div className='flex justify-evenly border-t-1 border-gray-400 mt-10 pt-5'>
                        <div className='bg-gray-200 w-42 h-12 flex justify-center items-center rounded-[10px]'><FaCartPlus size={25}/></div>
                        <div><button className='bg-green-800 w-42 h-12 rounded-[10px] text-white'>Buy Now</button> </div>
                    </div>
                </div>
            </div>

             <div>
                <div className="p-4 bg-white shadow rounded-lg text-center">
                    <img src={Sheep3} alt="" className="rounded-lg w-full h-[550px] mb-2 "/>
                    <p className='text-start text-[20px]'>Taxel</p>
                    <div className='flex justify-evenly border-t-1 border-gray-400 mt-10 pt-5'>
                        <div className='bg-gray-200 w-42 h-12 flex justify-center items-center rounded-[10px]'><FaCartPlus size={25}/></div>
                        <div><button className='bg-green-800 w-42 h-12 rounded-[10px] text-white'>Buy Now</button> </div>
                    </div>
                </div>
            </div>


                  <div className="pt-20 ">
                    <nav>
                      <ul className="flex justify-between font-bold">
                        <li>
                          <a href="#">
                            <FaHome size={30} className="ml-2" /> Home
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <FaShoppingBasket size={30} className="ml-2" /> Order
                          </a>
                        </li>
                        <li>
                            <Link to="/profile">
                          <a href="#">
                            <FaUser size={30} className="ml-2" /> Profile
                          </a>
                          </Link>
                        </li>
                      </ul>
                    </nav>
                  </div>

        </div>
    )
}
