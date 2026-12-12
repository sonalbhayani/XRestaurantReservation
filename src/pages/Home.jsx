
import NavBar from "../componets/Navbar";
import Serachbar from "../componets/Serachbar";
import RestaurantList from "../componets/RestaurantList";
import SwiperSection from "../componets/SwiperSection";
import { TbBrightnessAutoFilled } from "react-icons/tb";
import { IoMdAdd } from "react-icons/io";
import Footer from "../componets/Footer";

export default function Home() {

    return (
        <div className="w-full overflow-x-hidden">

            {/* Hero Section */}
            <div className="bg-sky-100 min-h-[70vh] pb-10">
                <NavBar />

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-[90%] lg:w-[80%] mx-auto py-10">

                    <div className="w-full md:w-1/2 text-center md:text-left">
                        <h3 className="text-gray-500 font-bold text-xl md:text-2xl mb-2">
                            Skip the wait! Reserve Online
                        </h3>

                        <h1 className="text-black font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
                            Table <span className="text-sky-500">Reservation</span>
                        </h1>

                        <p className="text-gray-500 text-base md:text-lg mb-4">
                            Connect instantly with our platform to reserve tables at your favorite restaurants.
                        </p>

                        <button className="bg-sky-500 rounded px-5 py-2 mb-2 text-white hover:bg-sky-600">
                            Find Restaurant
                        </button>
                    </div>

                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                            src="sideImage.png"
                            alt="cook image"
                            className="w-[70%] md:w-[85%] lg:w-[70%] object-contain"
                        />
                    </div>

                </div>

                {/* Search Section */}
                <div className="bg-white w-[95%] md:w-[85%] lg:w-[75%] mx-auto rounded-lg p-3 md:p-5">
                    <Serachbar />
                    <RestaurantList />
                </div>

            </div>

            {/* Swiper Section */}
            <div className="w-full mt-10">
                <SwiperSection />
            </div>

            {/* About Section */}
            <div className="bg-sky-100 min-h-[50vh] py-10 my-10">

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-[90%] lg:w-[80%] mx-auto">

                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                            src="logo.jpg"
                            alt="restaurant"
                            className="w-[70%] md:w-[85%] object-contain"
                        />
                    </div>

                    <div className="w-full md:w-1/2">
                        <h3 className="text-sky-500 font-bold text-lg md:text-xl mb-2">
                            EXPERIENCE FINE DINING AT ITS BEST
                        </h3>

                        <h1 className="text-black font-bold text-3xl md:text-4xl mb-4">
                            Table <span className="text-sky-500">Reservation</span>
                        </h1>

                        <p className="text-gray-500 text-base md:text-lg mb-4">
                            We make dining memorable with a seamless reservation system.
                            Book your perfect table and enjoy an exceptional culinary
                            experience with impeccable service.
                        </p>

                        <ul className="space-y-3">
                            <li className="flex items-center">
                                <TbBrightnessAutoFilled className="text-sky-500 mr-4 h-8 w-8 shrink-0" />
                                Easy Online Booking
                            </li>

                            <li className="flex items-center">
                                <TbBrightnessAutoFilled className="text-sky-500 mr-4 h-8 w-8 shrink-0" />
                                Special Occasion Planning
                            </li>

                            <li className="flex items-center">
                                <TbBrightnessAutoFilled className="text-sky-500 mr-4 h-8 w-8 shrink-0" />
                                Instant Confirmation
                            </li>
                        </ul>
                    </div>

                </div>
            </div>

            {/* Blog Section */}
            <div className="w-[95%] md:w-[85%] lg:w-[75%] mx-auto mb-10">

                <div className="text-center mb-8">
                    <h3 className="font-bold text-sky-500">
                        Blog & News
                    </h3>

                    <h1 className="font-bold text-2xl md:text-4xl text-black">
                        Read Our Latest News
                    </h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                    {[1, 2, 3].map((item) => (
                        <div key={item} className="rounded-lg bg-gray-100 overflow-hidden">

                            <img
                                src="1.jpg"
                                alt="Dining"
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-5">

                                <p className="text-gray-500 text-sm mb-2">
                                    Dining | March 31, 2026
                                </p>

                                <p className="text-sky-500 font-medium mb-4">
                                    Top 5 Fine Dining Experiences You Must Try
                                </p>

                                <div className="flex items-center gap-2">
                                    <img
                                        src="sideImage.png"
                                        alt="Chef"
                                        className="w-10 h-10 rounded-full object-cover"
                                    />

                                    <p>Chef John</p>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {/* Table Booking Section */}
            <div className="bg-sky-100 py-10 my-5">

                <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-[90%] lg:w-[80%] mx-auto">

                    <div className="w-full md:w-1/2">
                        <h3 className="text-sky-500 font-bold text-lg md:text-xl mb-2">
                            RESERVE YOUR DINING EXPERIENCE
                        </h3>

                        <h1 className="text-black font-bold text-3xl md:text-4xl mb-4">
                            Table Booking
                        </h1>

                        <p className="text-gray-500 text-base md:text-lg">
                            Discover the perfect dining experience at our restaurant.
                            From intimate dinners to special celebrations, we offer
                            seamless reservations that ensure your dining experience
                            is exactly as you envision. Our attentive staff is ready
                            to accommodate your preferences and dietary requirements.
                        </p>
                    </div>

                    <div className="w-full md:w-1/2 flex justify-center">
                        <img
                            src="waiter.jpg"
                            alt="Waiter"
                            className="w-[80%] md:w-full max-h-80 object-contain"
                        />
                    </div>

                </div>
            </div>

            {/* FAQ Section */}
            <div className="w-[95%] md:w-[85%] lg:w-[75%] mx-auto mb-10">

                <div className="text-center mb-8">
                    <h3 className="font-bold text-sky-500">
                        Get your Answer
                    </h3>

                    <h1 className="font-bold text-2xl md:text-4xl text-black">
                        Frequently Asked Questions
                    </h1>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8">

                    <div className="w-full md:w-1/2">
                        <img
                            src="restro.jpg"
                            alt="Restaurant"
                            className="w-full rounded-lg object-cover"
                        />
                    </div>

                    <div className="w-full md:w-1/2">

                        <ul className="divide-y divide-gray-200">

                            {[
                                "How does the reservation system work?",
                                "What is your cancellation policy?",
                                "Do you accommodate special dietary requirements?",
                                "Can I make group reservations?"
                            ].map((question, index) => (

                                <li key={index} className="py-5">

                                    <div className="flex items-center justify-between gap-3">

                                        <p className="font-bold text-base md:text-lg text-gray-800">
                                            {question}
                                        </p>

                                        <IoMdAdd className="text-sky-500 h-8 w-8 shrink-0" />

                                    </div>

                                </li>

                            ))}

                        </ul>

                    </div>

                </div>
            </div>

            <Footer />

        </div>
    );
}
