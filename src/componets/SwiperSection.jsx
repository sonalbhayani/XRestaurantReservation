// import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';
import images from "../image.json";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


// init Swiper:


export default function SwiperSection() {
    return (
       <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        className='w-[70%]'
        >
        {images.map((image) => (
            <SwiperSlide key={image.id}>
            <img
                className="h-70 w-full"
                src={image.url}
                alt={image.name}
            />
            </SwiperSlide>
        ))}
        </Swiper>
        
    )
}
