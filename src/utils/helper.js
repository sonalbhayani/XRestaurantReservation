import axios from "axios";
const getState=async ()=>{
    try{
        let url="https://restaurantdata.onrender.com/states";
        let result=await axios.get(url).then((result) => {
                return result.data;
            }).catch((error) => {
                return null;
            });
        return result;
    }catch(error){
        return null;
    }

}
const getCities=async(state)=>{
// https://restaurantdata.onrender.com/cities/:state  (e.g., )
    try{
        let url=`https://restaurantdata.onrender.com/cities/${state}`;
        let result=await axios.get(url).then((result) => {
                return result.data;
            }).catch((error) => {
                return null;
            });
        return result;
    }catch(error){
        return null;
    }
}
const getRestro=async(state,city)=>{
// 
https://restaurantdata.onrender.com/restaurants?state=<state-name>&city=<city-name>  (e.g., https://restaurantdata.onrender.com/restaurants?state=Texas&city=Austin)
    try{
        let url=`https://restaurantdata.onrender.com/restaurants?state=${state}&city=${city}`;
        let result=await axios.get(url).then((result) => {
                return result.data;
            }).catch((error) => {
                return null;
            });
        return result;
    }catch(error){
        return null;
    }
}
export {getState,getCities,getRestro};
