import SelectBox from "./SelectBox"
import { FiSearch } from 'react-icons/fi';
import Button from "./Button";
import {useState,useEffect,useContext} from 'react';
import { stateContext } from "../context/StateContext";
import { getCities } from "../utils/helper";
import { useNavigate } from "react-router-dom";
import BookingModal from "./BookingModal";

export default function Serachbar() {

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
        <div  id="state">
            <SelectBox
            placeholder="State"
            name="state"
           
            options={stateList}
            value={state}
            className="w-full"
             disabled={false}
             setFunction={setState}
        />
        </div>
        
 <div  id="city">
        <SelectBox
            placeholder="City"
            name="city"
            
            options={citiesList}
            value={city}
            className="w-full"
            disabled={disable}
              setFunction={setCity}
        />
        </div>

        <Button data="Search" id="searchBtn" onClick={handleClick}/>
    </div>

    
</div>
       
    )
}
