import { IoMdMenu } from "react-icons/io";
import { Link ,useNavigate } from "react-router-dom";

export default function NavBar() {
     const navigate = useNavigate();

        const handleClick = () => {
            navigate("/my-bookings");
        };
    return (
        
        <div className="bg-sky-100 h-[100px] w-full">
            <div className="bg-sky-500 h-[40px] w-full text-white text-center py-2">
                <p>Stay updated with the latest restaurants and maximize your dining experience with our platform.</p>
            </div>
            <div className="flex md:justify-around justify-between p-4 flex-row">
                 <div className="p-2">
                <img src="logo.jpg" alt="Vite logo" className="w-[30px]"/>
            </div>
            <div className="hidden md:block">            
                <div className="p-2 flex flex-col md:flex-row gap-5 item-center justify-center ">
                <h4 className="p-2 cursor-pointer">
                    <Link to="/search">Find Restaurant</Link></h4>
                <h4 className="p-2 cursor-pointer">
                    <Link to="/">Locations</Link></h4>
                <h4 className="p-2 cursor-pointer">
                    <Link to="/my-bookings">Reservations</Link></h4>
                <h4 className="p-2 cursor-pointer">Special Menus</h4>
                <h4 className="p-2 cursor-pointer">Restaurant Management Software</h4>
                <h4 className="p-2 cursor-pointer">Services</h4>
                <button className="bg-sky-500 rounded p-2 text-white cursor-pointer" onClick={handleClick}>My Bookings</button>
                </div>

            </div>
            <button className="block md:hidden">
                <IoMdMenu />

            </button>
            </div>
           
        </div>
    )
}
