import InputBox from "./InputBox";
import Button from "./Button";
import { FaGooglePlay } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";

export default function Footer() {
    return (
        <div>
           <div className="bg-sky-100 min-h-[20%] py-10 mt-5  place-items-center">
                
                <div className="flex flex-col md:flex-row m-2  ml-50 justify-around item-center place-items-center">
                   <div className="md:w-[50%] w-full my-2">
                        <img src="footer.jpg" alt="cook image" className="w-[50%] h-[50%]"/>
                    </div>
                    <div className="md:w-[50%] w-full m-2">
                        <h3 className="text-black-500 font-bold text-4xl mb-2">Download the</h3>
                         <h3 className="text-sky-500 font-bold text-4xl mb-2">Restaurant Booking</h3>
                          <h3 className="text-black-500 font-bold text-4xl mb-2">App</h3>
                          <p>Get the link to download the app</p>
                          <div className="flex flex-row mt-5">
                            <InputBox name="phone_number" id="phone_number" placeholder="9829889298"/>
                              <Button data="Send SMS" id="sms" />
                          </div>
                            <div className="flex flex-row mt-5">
                                <div className="flex items-center w-[25%]  px-3 py-2 border border-gray-300 rounded-lg bg-black text-white p-3 rounded focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                                    <FaGooglePlay  className="text-white mr-3"/> 
                                    <button className="">Google Play</button>
                                </div>   
                                 <div className="ml-5 flex items-center w-[20%]  px-3 py-2 border border-gray-300 rounded-lg bg-black text-white p-3 rounded focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                                    <FaApple  className="text-white mr-3"/> 
                                    <button className="">App Store</button>
                                </div>     

                          </div>
                    </div>
                    
                    
                </div>
                
               
            </div>  
            <div className="bg-sky-500  w-full place-items-center pt-10 ">
                <div className="flex flex-col md:flex-row w-[70%] justify-between">
                    <div className="flex flex-col">
                        <img src="logo.jpg" alt="Vite logo" className="w-[140px]"/>
                        <div className="flex flex-row mt-10 gap-5">
                            <FaFacebook  className="text-white w-[20px]"/>
                            <FaTwitter className="text-white w-[20px]"/>
                            <FaYoutube className="text-white w-[20px]"/>
                            <FaPinterest className="text-white w-[20px]"/>
                        </div>
                       <div className="bg-sky-550 w-full py-10 text-white mt-10">
                            <p>Copyright &copy;2026 FineDining.com. All Rights Reserved</p>
                        </div>
                       
                    </div>
                    <div>
                        <div className="flex flex-row">
                            <ul className="mr-4">
                                <li className="mb-2"><div className="flex flex-row  place-items-center text-white">
                                  <FaAngleRight className="text-white mr-2 "/>About Our Restaurant</div></li>
                                <li className="mb-2">
                                    <div className="flex flex-row  place-items-center 
                                    text-white"> 
                                    <FaAngleRight className="text-white mr-2 "/>Menu</div></li>
                                <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Photo Gallery</div></li>
                                    <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Contact Us</div></li>
                                    <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Terms of Service</div></li>
                            </ul>
                            <ul className="mx-4">
                                <li className="mb-2"><div className="flex flex-row  place-items-center text-white">
                                  <FaAngleRight className="text-white mr-2 "/>Resevations</div></li>
                                <li className="mb-2">
                                    <div className="flex flex-row  place-items-center 
                                    text-white"> 
                                    <FaAngleRight className="text-white mr-2 "/>Special Events</div></li>
                                <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Private Dining</div></li>
                                    <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Coustomer Support</div></li>
                                    <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Gift Cards</div></li>
                            </ul>
                            <ul className="mx-4">
                                <li className="mb-2"><div className="flex flex-row  place-items-center text-white">
                                  <FaAngleRight className="text-white mr-2 "/>Our Cuisine</div></li>
                                <li className="mb-2">
                                    <div className="flex flex-row  place-items-center 
                                    text-white"> 
                                    <FaAngleRight className="text-white mr-2 "/>Wine List</div></li>
                                <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Chef's Special</div></li>
                                    <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Catering Services</div></li>
                                    <li className="mb-2"><div className="flex flex-row  place-items-center 
                                text-white">
                                    <FaAngleRight className="text-white mr-2 "/>Loyalty Program</div></li>
                            </ul>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    )
}
