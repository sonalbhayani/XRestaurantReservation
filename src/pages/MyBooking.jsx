import React from 'react'
import NavBar from "../componets/Navbar";
import SearchBy from "../componets/SearchBy";
import Footer from "../componets/Footer";
import Button from "../componets/Button";
import { FaThumbsUp } from "react-icons/fa";

export default function MyBooking() {
    return (
       <div className="place-items-center bg-sky-100">
                   <div className="bg-sky-100 w-full pb-10">
                       <NavBar/>
                        <div className="w-[70%] m-auto mt-10 rounded">
                       
                            <h2 className="pt-5 text-xl font-bold">My Bookings</h2>           
                       </div>
                       
                       <div className="bg-white w-[70%] m-auto mt-10 rounded">
                       
                           <SearchBy/>              
                       </div>
                   </div>
                   <div className="bg-[#EFF5FE] w-full pb-10 place-items-center">
                       <div className="w-[70%]">
                           
                           <div className="flex md:flex-row flex-col gap-2">
                               <div className="w-[70%] ">
                                   <div className="bg-white p-5 flex md:flex-row flex-col rounded mt-3">
                                       <div className="w-[10%] rounded">
                                           <img src="3.jpg" alt="" />
                                       </div>
                                       <div className="w-[50%] ml-4">
                                           <h2 className="text-sky-500 font-bold text-l m-2">Austin Food Expo</h2>
                                           <p className="font-semibold m-1">Austin,Texas</p>
                                           <p className="m-1">555 main St,Austin,Texas</p>
                                           <p className="text-green-600 font-semibold m-1">FREE <span className="text-black"><strike>₹500</strike> Registration fee</span></p>
                                           <hr className="text-gray-300 mt-4"/>
                                           <div className="bg-green-600 w-[10%] mt-2 p-1 rounded flex flex-row text-white">
                                               <FaThumbsUp className="text-white m-1"/> 4
                                           </div>
                                       </div>
                                       <div className="w-[40%]">
                                           <button className='outline outline-offset-2 outline-sky-500 text-sky-500 p-1 rounded mx-4'>11:00 AM</button>
                                        <button className='outline outline-offset-2 outline-green-500 text-green-500 p-1 rounded '>25 March 2025</button>
                                       </div>
       
                                   </div>
       
                                   <div className="bg-white p-5 flex md:flex-row flex-col rounded mt-3">
                                       <div className="w-[10%] rounded">
                                           <img src="3.jpg" alt="" />
                                       </div>
                                       <div className="w-[50%] ml-4">
                                           <h2 className="text-sky-500 font-bold text-l m-2">Austin Food Expo</h2>
                                           <p className="font-semibold m-1">Austin,Texas</p>
                                           <p className="m-1">555 main St,Austin,Texas</p>
                                           <p className="text-green-600 font-semibold m-1">FREE <span className="text-black"><strike>₹500</strike> Registration fee</span></p>
                                           <hr className="text-gray-300 mt-4"/>
                                           <div className="bg-green-600 w-[10%] mt-2 p-1 rounded flex flex-row text-white">
                                               <FaThumbsUp className="text-white m-1"/> 4
                                           </div>
                                       </div>
                                       <div className="w-[40%]">
                                           <button className='outline outline-offset-2 outline-sky-500 text-sky-500 p-1 rounded mx-4'>11:00 AM</button>
                                        <button className='outline outline-offset-2 outline-green-500 text-green-500 p-1 rounded '>25 March 2025</button>
                                       </div>
       
                                   </div>
       
                               </div>
                               <div className="w-[30%] rounded">
                                   <img src="4.jpg" alt="" />
                               </div>
       
                           </div>
                       </div>
                   </div>
       
                   <Footer/> 
                  
               </div>
    )
}
