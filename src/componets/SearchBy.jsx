import React from 'react'
import { FiSearch } from 'react-icons/fi';
import Button from "./Button";
import {useState} from 'react';
export default function SearchBy() {
    return (
         <div className="bg-white w-[90%] md:w-[70%] p-6 md:pt-10 rounded-xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row gap-3 items-center justify-center">
        
                <input
                    placeholder="Search By Restaurant"
                    name="resturant"
                    id="resturant"
                    type="text"
                    className="w-full border rounded p-2 border-gray-300"
                />
        
                <Button data="Search" id="searchBtn1"/>
            </div>
        
            
        </div>
    )
}
