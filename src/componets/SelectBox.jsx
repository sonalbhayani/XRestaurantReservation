
import { FiSearch } from 'react-icons/fi';

export default function SelectBox({name,id,options = [],placeholder,disabled, setFunction,value}) {
        const handleChange=(e)=>{
            setFunction(e.target.value);
        }
    return (
        <div className='w-full'>
             <div className="flex items-center w-full justify-center px-3 py-2 border border-gray-300 rounded-lg bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                    <FiSearch className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                    <select name={name} id={id} disabled={disabled} 
                    onChange={(e)=>handleChange(e)} value={value}
                    aria-label={placeholder} className='w-full'>
                        <option value="" key={name}>{placeholder}</option>
                        {options.map((ele) => (
                            <option key={ele} value={ele}>
                            {ele}
                            </option>
                        ))}
                        </select>
                   
                    </div>      
        </div>
       

    )
}
