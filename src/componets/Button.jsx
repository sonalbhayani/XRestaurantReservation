import { FiSearch } from 'react-icons/fi';

export default function Button({data,id,onClick }) {
    return (
        <div>
             <div className="flex items-center w-full  px-3 py-2 border border-gray-300 rounded-lg bg-blue-500 text-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                    {data=="Search" &&  <FiSearch className="w-5 h-5 text-white-400 mr-2 shrink-0" />}
                    <button type="submit" id={id} className='cursor-pointer' onClick={(e)=>onClick(e)}>{data}</button>
                    </div>     
        </div>
    )
}
