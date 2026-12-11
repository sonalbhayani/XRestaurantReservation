import NavBar from "../componets/Navbar";
import Serachbar from "../componets/Serachbar";

export default function Search() {
    return (
        <div className="place-items-center">
            <div className="bg-sky-100 w-full pb-10">
                <NavBar/>
                <div className="bg-white w-[70%] m-auto mt-10 rounded">
                    <Serachbar/>              
                </div>
            </div>
        </div>
    )
}
