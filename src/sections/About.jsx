import { motion } from "framer-motion"
import { FaCameraRetro, FaGift, FaUsers } from "react-icons/fa"

function About() {

  const features = [
    {
      icon: <FaCameraRetro />,
      title: "Professional Photography",
      desc: "Wedding shoots, outdoor photography and cinematic memories.",
    },
    {
      icon: <FaGift />,
      title: "Customized Gifts",
      desc: "Unique personalized gifts designed with creativity and love.",
    },
    {
      icon: <FaUsers />,
      title: "Happy Customers",
      desc: "Hundreds of customers trusted our services and creations.",
    },
  ]

  return (
    <section
      id="about"
      className="relative py-24 bg-black overflow-hidden"
    >

      {/* Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGES */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >

            {/* Main Image */}
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2070&auto=format&fit=crop"
              alt=""
              className="rounded-[30px] w-full h-[500px] object-cover shadow-2xl"
            />

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute -bottom-10 -right-5 bg-white/10 backdrop-blur-lg border border-white/10 p-6 rounded-3xl w-60"
            >

              <h2 className="text-4xl font-bold text-yellow-400 mb-2">
                500+
              </h2>

              <p className="text-gray-300">
                Happy Clients & Successful Projects
              </p>

            </motion.div>

          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >

            <p className="text-yellow-400 uppercase tracking-[4px] mb-4 text-sm">
              About Us
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">

              Creating Memories &
              <span className="text-yellow-400"> Personalized Gifts</span>

            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">

              Malavika Studio & Gift Shop specializes in professional photography,
              customized gifts, printing solutions, LED frames, mugs, pillows,
              wedding shoots and memorable creative experiences.

            </p>

            {/* FEATURES */}
            <div className="grid sm:grid-cols-2 gap-6">

              {features.map((item, index) => (

                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="bg-white/5 border border-white/10 backdrop-blur-lg p-6 rounded-3xl hover:border-yellow-400/40 transition duration-500"
                >

                  <div className="text-yellow-400 text-4xl mb-5">
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>

                </motion.div>

              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  )
}

export default About