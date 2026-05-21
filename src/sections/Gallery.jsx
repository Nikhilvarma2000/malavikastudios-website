import { useState } from "react"

import { motion } from "framer-motion"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"

import "swiper/css"

import { PhotoProvider, PhotoView } from "react-photo-view"
import "react-photo-view/dist/react-photo-view.css"

function Gallery() {

  const categories = [
    "All",
    "Wedding",
    "Gifts",
    "Frames",
    "Printing",
  ]

  const [active, setActive] = useState("All")

  const images = [
    {
      category: "Wedding",
      image:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2070&auto=format&fit=crop",
    },
    {
      category: "Wedding",
      image:
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=2070&auto=format&fit=crop",
    },
    {
      category: "Gifts",
      image:
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=2070&auto=format&fit=crop",
    },
    {
      category: "Frames",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop",
    },
    {
      category: "Printing",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=2070&auto=format&fit=crop",
    },
    {
      category: "Gifts",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2070&auto=format&fit=crop",
    },
  ]

  const filteredImages =
    active === "All"
      ? images
      : images.filter((item) => item.category === active)

  return (
    <section
      id="gallery"
      className="relative py-24 bg-black overflow-hidden"
    >

      {/* Glow */}
      <div className="absolute left-0 top-20 w-80 h-80 bg-yellow-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >

          <p className="text-yellow-400 uppercase tracking-[4px] mb-4 text-sm">
            Gallery Showcase
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">

            Our Creative
            <span className="text-yellow-400"> Collection</span>

          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">

            Explore our premium photography, personalized gifts,
            frames and memorable creations.

          </p>

        </motion.div>

        {/* Top Carousel */}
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
          className="mb-16"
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

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">

          {categories.map((category, index) => (

            <button
              key={index}
              onClick={() => setActive(category)}
              className={`px-6 py-3 rounded-full border transition duration-300 font-semibold ${
                active === category
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "border-white/20 text-white hover:border-yellow-400 hover:text-yellow-400"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

        {/* Masonry Grid */}
        <PhotoProvider>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">

            {filteredImages.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
               className="break-inside-avoid overflow-hidden rounded-[30px] group cursor-pointer image-glow border border-white/10"
              >

                <PhotoView src={item.image}>

                  <img
                    src={item.image}
                    alt=""
                    className="w-full object-cover rounded-[30px] group-hover:scale-110 transition duration-700"
                  />

                </PhotoView>

              </motion.div>

            ))}

          </div>

        </PhotoProvider>

      </div>

    </section>
  )
}

export default Gallery