import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Search from "./pages/Search";
import MyBooking from "./pages/MyBooking";
import {getState,getCities,getRestro} from "./utils/helper.js";
import { stateContext } from "./context/StateContext.js";
import { useState,useEffect } from "react";
import  useLocalstorage from "./customHook/useLocalstorage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path:"/search",
    element: <Search/>,
  },
  {
    path:"/my-bookings",
    element: <MyBooking/>
  }
  
]);

function App() {
 
  const [stateList, setStateList]=useState([]);
 const [bookings, setBookings] = useLocalstorage({
  key: "bookings",
  initialValue: []
});
   const [disable,setDisable]=useState(true);
      const [citiesList,setCitiesList]=useState([]);
      const [state,setState]=useState("");
       const [city,setCity]=useState("");
       const [restroList,setRestroList]=useState([]);
      useEffect(()=>{
          const fetchCites=async()=>{
              const cities=await getCities(state);
              setCitiesList(cities);
              
          }
          if(state!==""){
              fetchCites();
              setDisable(false);
          }else{
              setCitiesList([]);
              setCity("");
          }
          
      },[state])

  useEffect(()=>{
   const fetchState = async () => {
        const data = await getState();
        setStateList(data || []);
    };

    fetchState();
    
  },[])
  const fetchRestro = async () => {
        const data = await getRestro(state,city);
        console.log(data);
        setRestroList(data || []);
    };
 

  return(
  <stateContext.Provider value={{disable,stateList,citiesList,setState,setCity,fetchRestro,restroList,state,city,bookings, setBookings}}>
  <RouterProvider router={router} />;
  </stateContext.Provider>
  )
}

export default App;
