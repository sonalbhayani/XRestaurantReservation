import { GrRestaurant } from "react-icons/gr";
import { MdMyLocation } from "react-icons/md";
import { BsLifePreserver } from "react-icons/bs";
import { BiFoodMenu } from "react-icons/bi";
import { SlSettings } from "react-icons/sl";

export default function RestaurantList() {
    return (
        <div className="flex flex-col items-center place-items-center m-auto pt-10 w-[70%] bg-white">
        <h2 className="font-bold text-xl">You may be looking for</h2>

        <div className="flex flex-wrap justify-center">
                <div className="flex flex-row">
                    <div className="flex  flex-col bg-gray-200 p-5 m-5 place-items-center justify-center rounded">
                        <GrRestaurant className="w-16 h-32" />
                        <p className="text-gray">Restaurant</p>
                    </div>
                    <div className="flex  flex-col bg-gray-200 p-5 m-5 place-items-center justify-center rounded">
                        <MdMyLocation className="w-16 h-32" />
                        <p  className="text-gray">Location</p>
                    </div>
                    <div className="flex flex-col bg-gray-200 p-5 m-5 place-items-center justify-center rounded">
                        <BsLifePreserver className="w-16 h-32" />
                        <p  className="text-gray">Reservations</p>
                    </div>
                    <div className="flex  flex-col bg-gray-200 p-5 m-5 place-items-center justify-center rounded">
                        <BiFoodMenu className="w-16 h-32" />
                        <p  className="text-gray">Special Menus</p>
                    </div>
                    <div className="flex  flex-col bg-gray-200 p-5 m-5 place-items-center justify-center rounded">
                        <SlSettings className="w-16 h-32" />
                        <p  className="text-gray">Services</p>
                    </div>
                </div>
        </div>
    </div>
    )
}
