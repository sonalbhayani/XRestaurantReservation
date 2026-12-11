import NavBar from "../componets/Navbar";
import Serachbar from "../componets/Serachbar";
import RestaurantList from "../componets/RestaurantList";
import SwiperSection from "../componets/SwiperSection";
import { TbBrightnessAutoFilled } from "react-icons/tb";
import { IoMdAdd } from "react-icons/io";
import Footer from "../componets/Footer";


export default function Home() {
    return (
        <div className="place-items-center">
            <div className="bg-sky-100 min-h-[70vh] pb-10">
                <NavBar/>
                <div className="flex flex-col md:flex-row m-5  ml-50 justify-around place-items-center">
                    <div className="md:w-[50%] w-full mb-20">
                        <h3 className="text-gray-500 font-bold text-2xl mb-2">Skip the wait! Reserve Online</h3>
                        <h1 className="text-black-500 font-bold text-4xl mb-4">Table <span className="text-sky-500">Reservation</span></h1>
                        <p className="text-gray-500 text-l mb-2">Connect instantly with our platform to reseve tables at your favorite restaurants.</p>
                        <button className="bg-sky-500 rounded p-2 mb-2 text-white">Find Restaurant</button>
                    </div>
                    <div className="md:w-[50%] w-full mb-5">
                        <img src="sideImage.png" alt="cook image" className="w-[50%] "/>
                    </div>
                </div>
                <div className="bg-white w-[70%] m-auto rounded">
                    <Serachbar/>
                    <RestaurantList/>
                </div>
                
               
            </div>
           <div className="w-full mt-10">
                <SwiperSection />
            </div>
            <div className="bg-sky-100 min-h-[50vh] pb-10 my-10  place-items-center">
                
                <div className="flex flex-col md:flex-row m-5  ml-50 justify-around place-items-center">
                   <div className="md:w-[50%] w-full mb-5">
                        <img src="logo.jpg" alt="cook image" className="w-[50%] "/>
                    </div>
                    <div className="md:w-[50%] w-full m-20">
                        <h3 className="text-sky-500 font-bold text-xl mb-2">EXPRINCE FINE DINNING AT ITS BEST</h3>
                        <h1 className="text-black-500 font-bold text-4xl mb-4">Table <span className="text-sky-500">Reservation</span></h1>
                        <p className="text-gray-500 text-l mb-2 ">we make dining memorable with seamless reservation system,Book your perfect table and enjoy an exception culinary experience with impeccable serveice.</p>
                        <ul>
                            <li><div className="flex flex-row  place-items-center">
                                <TbBrightnessAutoFilled className="text-sky-500 mr-4 h-10"/> Easy Online Booking</div></li>
                            <li><div className="flex flex-row  place-items-center"><TbBrightnessAutoFilled className="text-sky-500 mr-4 h-10"/> Speical Occasion Planning</div></li>
                            <li><div className="flex flex-row  place-items-center"><TbBrightnessAutoFilled className="text-sky-500 mr-4 h-10"/> Instant Confirmation</div></li>
                        </ul>
                    </div>
                    
                </div>
                
               
            </div>
            <div className="bg-white w-[70%] place-items-center mb-10">
                <h3 className="font-bold text-sky-500">Blog & News</h3>
                <h1 className="font-bold text-4xl text-black-500">Read Our Latest News</h1>
                <div className="flex flex-row gap-5 m-10">
                    <div className="border-gray-500 rounded bg-gray-100">
                        <img src="1.jpg" alt="logo" className="w-[400px] h-[200px] mb-3" />
                        <p className="text-gray-500 pl-5">Dining | March 31,2026</p>
                        <p className="text-sky-500 text-l pl-5">Top 5 Fine Dinning Experinces you Must Try</p>
                        <div className="pl-5 flex flex-row gap-2 place-items-center mb-5">
                            <img src="sideImage.png" alt="" className="w-10 h-10 rounded-full" />
                            <p>Chef Jhon</p>
                        </div>
                    </div>
                    <div className="border-gray-500 rounded bg-gray-100">
                        <img src="1.jpg" alt="logo" className="w-[400px] h-[200px] mb-3" />
                        <p className="text-gray-500 pl-5">Dining | March 31,2026</p>
                        <p className="text-sky-500 text-l pl-5">Top 5 Fine Dinning Experinces you Must Try</p>
                        <div className="pl-5 flex flex-row gap-2 place-items-center mb-5">
                            <img src="sideImage.png" alt="" className="w-10 h-10 rounded-full" />
                            <p>Chef Jhon</p>
                        </div>
                    </div>
                    <div className="border-gray-500 rounded bg-gray-100">
                        <img src="1.jpg" alt="logo" className="w-[400px] h-[200px] mb-3" />
                        <p className="text-gray-500 pl-5">Dining | March 31,2026</p>
                        <p className="text-sky-500 text-l pl-5">Top 5 Fine Dinning Experinces you Must Try</p>
                        <div className="pl-5 flex flex-row gap-2 place-items-center mb-5">
                            <img src="sideImage.png" alt="" className="w-10 h-10 rounded-full" />
                            <p>Chef Jhon</p>
                        </div>
                    </div>

                </div>

            </div>
             <div className="bg-sky-100 min-h-[20%] pb-10 my-5  place-items-center">
                
                <div className="flex flex-col md:flex-row m-2  ml-50 justify-around item-center place-items-center">
                  
                    <div className="md:w-[50%] w-full m-2">
                        <h3 className="text-sky-500 font-bold text-xl mb-2">RESERVE YOUR DINNING EXPERINCE</h3>
                        <h1 className="text-black-500 font-bold text-4xl mb-4">Table Booking</h1>
                        <p className="text-gray-500 text-l mb-2 ">Discover the prefect dining experinceat our restaurant.From intimate dinners to special celebrations, we offer seamless resevations that ensure your dining experince is exatly as you envision.Our attentive staff is ready to accommodate your preferences and directary requirements.</p>
                        
                    </div>
                     <div className="md:w-[50%] w-full my-2">
                        <img src="waiter.jpg" alt="cook image" className="w-[50%] h-[50%]"/>
                    </div>
                    
                </div>
                
               
            </div>
            <div className="bg-white w-[70%] place-items-center mb-10">
                <h3 className="font-bold text-sky-500">Get your Answer</h3>
                <h1 className="font-bold text-4xl text-black-500">Frequently Asked Questions</h1>
                <div className="flex flex-col md:flex-row m-2  ml-50 justify-around item-center place-items-center">
                  <div className="md:w-[50%] w-full m-5">
                        <img src="restro.jpg" alt="cook image"/>
                    </div>
                    <ul>
                        <li>
                            <div className="flex flex-row  place-items-center gap-5">
                                <p className="font-bold text-l text-gray-800 w-[80%]" >
                                    How does the resevation system work?</p>  
                                      <p className="w-[20%]"><IoMdAdd className="text-sky-500 h-10"/></p>
                                    
                            </div>
                        </li>
                        <li>
                            <div className="flex flex-row  place-items-center gap-5">
                                <p className="font-bold text-l text-gray-800 w-[80%]" >
                                    what is your cancellation policy?</p>  
                                    <p className="w-[20%]"><IoMdAdd className="text-sky-500  h-10"/></p>
                                    
                                    
                            </div>
                        </li>
                        <li>
                            <div className="flex flex-row  place-items-center">
                                <p className="font-bold text-l text-gray-800 w-[80%]" >
                                    Do you accommodate special dietary requirements?</p>  
                                    <p className="w-[20%]"><IoMdAdd className="text-sky-500 h-10"/></p>
                                    
                            </div>
                        </li>
                        <li>
                            <div className="flex flex-row  place-items-center">
                                <p className="font-bold text-l text-gray-800 w-[80%]" >
                                    can i make group resevations?</p>  
                                    <p className="w-[20%]"><IoMdAdd className="text-sky-500 h-10"/></p>
                                    
                            </div>
                        </li>
                        
                    </ul>
                     
                    
                </div>

            </div>
            <Footer/> 
           
        </div>
    )
}
