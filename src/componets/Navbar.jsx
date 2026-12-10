

export default function NavBar() {
    return (
        
        <div className="bg-sky-100 h-[100px] w-full">
            <div className="bg-sky-500 h-[20px] w-full"></div>
            <div className="flex flex-col md:justify-around md:flex-row">
                 <div className="p-2">
                <img src="logo.jpg" alt="Vite logo" className="w-[30px]"/>
            </div>
            <div className="p-2 flex flex-row gap-5 item-center justify-center">
                <h4 className="p-2">Find Restaurant</h4>
                <h4 className="p-2">Locations</h4>
                <h4 className="p-2">Reservations</h4>
                <h4 className="p-2">Special Menus</h4>
                <h4 className="p-2">Restaurant Management Software</h4>
                <h4 className="p-2">Services</h4>
                <button className="bg-sky-500 rounded p-2 text-white">My Bookings</button>
            </div>
            </div>
           
        </div>
    )
}
