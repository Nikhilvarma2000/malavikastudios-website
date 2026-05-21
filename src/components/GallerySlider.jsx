import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"

import "swiper/css"

function GallerySlider({ images }) {

  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      loop={true}
      breakpoints={{
        0: {
          slidesPerView: 1.2,
          spaceBetween: 15,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 25,
        },
      }}
    >

      {images.map((item, index) => (

        <SwiperSlide key={index}>

          <div className="overflow-hidden rounded-[30px] group">

            <img
              src={item.image}
              alt=""
              className="h-[350px] w-full object-cover group-hover:scale-110 transition duration-700"
            />

          </div>

        </SwiperSlide>

      ))}

    </Swiper>
  )
}

export default GallerySlider