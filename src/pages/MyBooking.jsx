
import React, { useContext } from 'react';
import NavBar from "../componets/Navbar";
import SearchBy from "../componets/SearchBy";
import Footer from "../componets/Footer";
import { FaThumbsUp } from "react-icons/fa";
import { stateContext } from "../context/StateContext";

export default function MyBooking() {
    const { bookings } = useContext(stateContext);

    return (
        <div className="min-h-screen bg-sky-100">

            <div className="w-full pb-10">
                <NavBar />

                <div className="w-[95%] md:w-[85%] lg:w-[70%] mx-auto mt-6 md:mt-10">
                    <h1 className="pt-5 text-xl md:text-2xl font-bold">
                        My Bookings
                    </h1>
                </div>

                <div className="bg-white w-[95%] md:w-[85%] lg:w-[70%] mx-auto mt-6 md:mt-10 rounded-lg p-3 md:p-0">
                    <SearchBy />
                </div>
            </div>

            <div className="bg-[#EFF5FE] w-full py-6 md:py-10">

                <div className="w-[95%] md:w-[85%] lg:w-[70%] mx-auto">

                    <div className="flex flex-col lg:flex-row gap-5">

                        {/* Booking List */}
                        <div className="w-full lg:w-[70%]">

                            {bookings.length > 0 ? (
                                bookings.map((ele, index) => (

                                    <div
                                        key={ele.id || index}
                                        className="bg-white p-4 md:p-5 flex flex-col sm:flex-row gap-4 rounded-lg mt-3 shadow-sm"
                                    >

                                        {/* Restaurant Image */}
                                        <div className="w-full sm:w-28 shrink-0">
                                            <img
                                                src="3.jpg"
                                                alt="Restaurant"
                                                className="w-full h-40 sm:h-28 object-cover rounded-lg"
                                            />
                                        </div>

                                        {/* Restaurant Details */}
                                        <div className="flex-1 min-w-0">

                                            <h2 className="text-sky-500 font-bold text-lg">
                                                {ele.restaurantName}
                                            </h2>

                                            <p className="font-semibold mt-2 text-sm md:text-base">
                                                {ele.city}, {ele.state}
                                            </p>

                                            <p className="mt-1 text-sm text-gray-600 break-words">
                                                {ele.address}
                                            </p>

                                            <p className="text-green-600 font-semibold mt-2 text-sm">
                                                FREE
                                                <span className="text-black ml-1">
                                                    <strike>₹500</strike> Registration fee
                                                </span>
                                            </p>

                                            <hr className="border-gray-200 my-3" />

                                            <div className="bg-green-600 w-fit mt-2 px-2 py-1 rounded flex items-center gap-1 text-white text-sm">
                                                <FaThumbsUp />
                                                {ele.rating}
                                            </div>

                                        </div>

                                        {/* Booking Date & Time */}
                                        <div className="flex md:flex-row flex-col gap-2 sm:items-start sm:justify-start shrink-0">

                                            <button className="outline outline-1 outline-offset-2 outline-sky-500 text-sky-500 px-3 py-1 rounded text-sm">
                                                {ele.bookingTime}
                                            </button>

                                            <button className="outline outline-1 outline-offset-2 outline-green-500 text-green-500 px-3 py-1 rounded text-sm">
                                                {ele.bookingDate}
                                            </button>

                                        </div>

                                    </div>

                                ))
                            ) : (
                                <div className="bg-white p-8 rounded-lg text-center">
                                    <h2 className="text-lg font-semibold text-gray-600">
                                        No bookings found
                                    </h2>
                                    <p className="text-gray-500 mt-2">
                                        Your bookings will appear here.
                                    </p>
                                </div>
                            )}

                        </div>

                        {/* Sidebar Image */}
                        <div className="w-full lg:w-[30%]">
                            <img
                                src="4.jpg"
                                alt="Restaurant"
                                className="w-full h-48 sm:h-64 lg:h-auto object-cover rounded-lg"
                            />
                        </div>

                    </div>

                </div>
            </div>

            <Footer />

        </div>
    );
}
