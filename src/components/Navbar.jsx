import { useEffect, useState } from "react"
import { HiMenuAlt3, HiX } from "react-icons/hi"
import { motion, AnimatePresence } from "framer-motion"

function Navbar() {

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)

  }, [])

  const navLinks = [
    "Home",
    "About",
    "Services",
    "Gallery",
    "Contact",
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/60 backdrop-blur-2xl shadow-lg border-b border-yellow-500/20"
            : "bg-transparent"
        }`}
      >

        <div className="max-w-7xl mx-auto px-5 lg:px-10">

          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <motion.h1
              whileHover={{ scale: 1.05 }}
              className="text-2xl md:text-3xl font-bold tracking-[3px] cursor-pointer"
            >
              <span className="text-white">MALAVIKA</span>
            </motion.h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-10">

              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="text-white hover:text-yellow-400 transition duration-300 font-medium"
                >
                  {link}
                </a>
              ))}

              {/* Call Button */}
              <a
                href="tel:+919700555120"
                className="bg-yellow-400 hover:bg-yellow-300 text-black px-5 py-2 rounded-full font-semibold transition duration-300"
              >
                Call Now
              </a>

            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white text-3xl"
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>

          </div>

        </div>

      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 right-0 w-[75%] h-screen bg-black/95 backdrop-blur-xl z-50 md:hidden"
          >

            <div className="flex flex-col p-8 gap-8 mt-24">

              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-xl border-b border-white/10 pb-3 hover:text-yellow-400 transition"
                >
                  {link}
                </a>
              ))}

              {/* Call Button */}
              <a
                href="tel:+919700555120"
                className="bg-yellow-400 text-black text-center py-3 rounded-full font-bold"
              >
                Call Now
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919700555120"
                target="_blank"
                className="border border-yellow-400 text-yellow-400 text-center py-3 rounded-full font-bold"
              >
                WhatsApp
              </a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  )
}

export default Navbar