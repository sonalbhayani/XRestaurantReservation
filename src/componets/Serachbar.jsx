import SelectBox from "./SelectBox"
import { FiSearch } from 'react-icons/fi';
import Button from "./Button";
import {useState} from 'react';

export default function Serachbar() {
    const [state,setState]=useState([]);
    const [city,setCity]=useState([]);
    return (
        <div className="bg-white w-[90%] md:w-[70%] p-6 md:pt-10 rounded-xl mx-auto relative z-10">
    <div className="flex flex-col md:flex-row gap-3 items-center justify-center">
        <SelectBox
            placeholder="State"
            name="state"
            id="state"
            options={state}
            className="w-full"
        />

        <SelectBox
            placeholder="City"
            name="city"
            id="city"
            options={city}
            className="w-full"
        />

        <Button data="Search" id="searchBtn" />
    </div>

    
</div>
       
    )
}
