import SelectBox from "./SelectBox"
import { FiSearch } from 'react-icons/fi';
import Button from "./Button";
import {useState,useEffect,useContext} from 'react';
import { stateContext } from "../context/StateContext";
import { getCities } from "../utils/helper";
import { useNavigate } from "react-router-dom";
import BookingModal from "./BookingModal";

export default function Serachbar() {
    const [stateOpen, setStateOpen] = useState(false);
    const [cityOpen, setCityOpen] = useState(false);


    const {disable,stateList,citiesList,setState,setCity,fetchRestro,state,city}=useContext(stateContext);
     const navigate=useNavigate();
    const handleClick=(e)=>{
        e.preventDefault();
        fetchRestro();
        navigate("/search");
    
    }
   
    return (
        <div className="bg-white w-[90%] md:w-[70%] p-6 md:pt-10 rounded-xl mx-auto relative z-10">
    <div className="flex flex-col md:flex-row gap-3 items-center justify-center">
           <div className="relative w-full" id="state">
                <button
                    type="button"
                    onClick={() => {
                        setStateOpen(!stateOpen);
                        setCityOpen(false);
                    }}
                    className="w-full border border-gray-300 rounded-md p-3 bg-white flex justify-between items-center"
                >
                    <span>{state || "Select State"}</span>
                    <span>⌄</span>
                </button>

                {stateOpen && (
                    <ul className="absolute top-full left-0 w-full bg-white border rounded-md shadow-lg mt-1 max-h-48 overflow-y-auto z-50">
                        {stateList.map((item, index) => (
                            <li
                                key={index}
                                onClick={() => {
                                    setState(item);
                                    setStateOpen(false);
                                }}
                                className="p-3 hover:bg-sky-100 cursor-pointer"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
              {/* City Select */}
            <div className="relative w-full" id="city">
                <button
                    type="button"
                    disabled={disable}
                    onClick={() => {
                        setCityOpen(!cityOpen);
                        setStateOpen(false);
                    }}
                    className="w-full border border-gray-300 rounded-md p-3 bg-white flex justify-between items-center disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                    <span>{city || "Select City"}</span>
                    <span>⌄</span>
                </button>

                {cityOpen && (
                    <ul className="absolute top-full left-0 w-full bg-white border rounded-md shadow-lg mt-1 max-h-48 overflow-y-auto z-50">
                        {citiesList.map((item, index) => (
                            <li
                                key={index}
                                onClick={() => {
                                    setCity(item);
                                    setCityOpen(false);
                                }}
                                className="p-3 hover:bg-sky-100 cursor-pointer"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        <Button data="Search" id="searchBtn" onClick={handleClick}/>
    </div>

    
</div>
       
    )
}
