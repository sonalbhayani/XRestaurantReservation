
import NavBar from "../componets/Navbar";
import Serachbar from "../componets/Serachbar";
import Footer from "../componets/Footer";
import Button from "../componets/Button";
import { FaThumbsUp } from "react-icons/fa";
import { useState, useContext } from "react";
import { stateContext } from "../context/StateContext";
import BookingModal from "../componets/BookingModal";

export default function Search() {

    const { restroList,city } = useContext(stateContext);

    const [selectedRestaurant, setSelectedRestaurant] = useState(null);

    const handleClick = (item) => {
        setSelectedRestaurant(item);
    };

    return (
        <div className="w-full bg-sky-100 overflow-x-hidden">

            {/* Navbar and Searchbar */}
            <div className="bg-sky-100 w-full pb-8">

                <NavBar />

                <div className="bg-white w-[95%] md:w-[85%] lg:w-[70%] mx-auto mt-6 md:mt-10 rounded-lg p-3 md:p-0">
                    <Serachbar />
                </div>

            </div>

            {/* Restaurant List Section */}
            <div className="bg-[#EFF5FE] w-full py-8">

                <div className="w-[95%] md:w-[85%] lg:w-[70%] mx-auto">
                    {restroList.length!==0 &&
                    <div>
                        <h2 className="pt-2 text-lg md:text-xl font-semibold">
                            {restroList.length} restaurants available in {city}
                        </h2>
                        <p className="text-gray-500 pt-3 text-sm md:text-base">
                            Book tables with minimum wait-time & verified restaurant details
                        </p>
                        </div>
                        }
                   

                   

                    <div className="flex flex-col lg:flex-row gap-5 mt-4">

                        {/* Restaurant Cards */}
                        <div className="w-full lg:w-[70%]">

                            {restroList.length > 0 ? (

                                restroList.map((item, index) => (

                                    <div
                                        key={index}
                                        className="bg-white p-4 md:p-5 flex flex-col sm:flex-row gap-4 rounded-lg mt-3 shadow-sm"
                                    >

                                        {/* Restaurant Image */}
                                        <div className="w-full sm:w-28 shrink-0">

                                            <img
                                                src="3.jpg"
                                                alt="Restaurant"
                                                className="w-full h-44 sm:h-28 object-cover rounded-lg"
                                            />

                                        </div>

                                        {/* Restaurant Details */}
                                        <div className="flex-1 min-w-0">

                                            <h2 className="text-sky-500 font-bold text-lg mb-2">
                                                {item.restaurantName}
                                            </h2>

                                            <p className="font-semibold text-sm md:text-base mb-1">
                                                {item.city}, {item.state}
                                            </p>

                                            <p className="text-gray-600 text-sm break-words">
                                                {item.address}
                                            </p>

                                            <p className="text-green-600 font-semibold mt-2 text-sm">
                                                FREE
                                                <span className="text-black ml-1">
                                                    <strike>₹500</strike> Registration fee
                                                </span>
                                            </p>

                                            <hr className="border-gray-200 mt-3 mb-3" />

                                            <div className="bg-green-600 w-fit px-2 py-1 rounded flex items-center gap-1 text-white text-sm">
                                                <FaThumbsUp />
                                                {item.rating}
                                            </div>

                                        </div>

                                        {/* Booking Button */}
                                        <div className="w-full sm:w-auto flex flex-col sm:items-end sm:justify-between gap-3 shrink-0">

                                            <p className="text-green-600 text-sm font-medium">
                                                Available Today
                                            </p>

                                            <div className="w-full sm:w-auto">
                                                <Button
                                                    data="Book FREE Reservation"
                                                    onClick={() => handleClick(item)}
                                                />
                                            </div>

                                        </div>

                                    </div>

                                ))

                            ) : (

                                <div className="bg-white p-8 rounded-lg text-center mt-3">
                                    <h2 className="text-gray-600 font-semibold">
                                        No restaurants found
                                    </h2>
                                </div>

                            )}

                        </div>

                        {/* Sidebar Image */}
                        <div className="w-full lg:w-[30%]">

                            <img
                                src="2.jpg"
                                alt="Restaurant"
                                className="w-full h-48 sm:h-64 lg:h-auto object-cover rounded-lg"
                            />

                        </div>

                    </div>

                </div>

            </div>

            {/* Booking Modal */}
            {selectedRestaurant && (
                <BookingModal
                    restaurant={selectedRestaurant}
                    onClose={() => setSelectedRestaurant(null)}
                />
            )}

            <Footer />

        </div>
    );
}
