import { IoMdMenu } from "react-icons/io";

export default function NavBar() {
    return (
        
        <div className="bg-sky-100 h-[100px] w-full">
            <div className="bg-sky-500 h-[40px] w-full text-white text-center py-2">
                <p>Stay updated with the latest restaurants and maximize your dining experience with our platform.</p>
            </div>
            <div className="flex md:justify-around justify-between p-4 flex-row">
                 <div className="p-2">
                <img src="logo.jpg" alt="Vite logo" className="w-[30px]"/>
            </div>
            <div className="hidden md:block"className="hidden md:block">            
                <div className="p-2 flex flex-col md:flex-row gap-5 item-center justify-center ">
                <h4 className="p-2">Find Restaurant</h4>
                <h4 className="p-2">Locations</h4>
                <h4 className="p-2">Reservations</h4>
                <h4 className="p-2">Special Menus</h4>
                <h4 className="p-2">Restaurant Management Software</h4>
                <h4 className="p-2">Services</h4>
                <button className="bg-sky-500 rounded p-2 text-white">My Bookings</button>
                </div>

            </div>
            <button className="block md:hidden">
                <IoMdMenu />

            </button>
            </div>
           
        </div>
    )
}
