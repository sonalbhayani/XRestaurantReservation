import NavBar from "../componets/Navbar"

export default function Home() {
    return (
        <div className="bg-sky-100">
            <NavBar/>
            <div className="flex flex-col md:flex-row m-10 ml-50 justify-around place-items-center">
                <div className="w-[50%]">
                    <h3 className="text-gray-500 font-bold text-2xl mb-2">Skip the wait! Reserve Online</h3>
                    <h1 className="text-black-500 font-bold text-4xl mb-4">Table <span className="text-sky-500">Reservation</span></h1>
                    <p className="text-gray-500 text-l mb-2">Connect instantly with our platform to reseve tables at your favorite restaurants.</p>
                    <button className="bg-sky-500 rounded p-2 mb-2 text-white">Find Restaurant</button>
                </div>
                <div className="w-[50%]">
                    <img src="sideImage.png" alt="cook image" className="w-[50%] "/>
                </div>
            </div>
        </div>
    )
}
