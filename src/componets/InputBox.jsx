import React from 'react'

export default function InputBox({name,id,placeholder}) {
    return (
 <div className='w-[70%] mr-5'>
             <div className="flex items-center place-items-center w-full justify-center px-3 py-2 border border-gray-300 rounded-lg bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                    <span className="w-5 h-5 text-gray-400 mr-2 shrink-0 mr-5 mb-1" >+91</span>
                    <input type="text" name={name} id={id} placeholder={placeholder} 
                    className='w-full' />
                   
                    </div>      
        </div>
    )
}
