import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
const images = [
"/images_portfolio/hero.jpeg",
"/images_portfolio/hero2.jpeg",
"/images_portfolio/hero3.jpeg",
"/images_portfolio/hero4.jpeg",
];

const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
const interval = setInterval(() => {
setCurrentImage((prev) => (prev + 1) % images.length);
}, 4000);


return () => clearInterval(interval);


}, []);

return ( <section
  id="home"
  className="relative h-screen overflow-hidden bg-black"
>


  {/* Background Slideshow */}
  <motion.img
    key={currentImage}
    src={images[currentImage]}
    alt="Hero Background"
    initial={{ opacity: 0, scale: 1.15 }}
    animate={{
      opacity: 1,
      scale: 1.05,
    }}
    transition={{
      duration: 3,
    }}
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* Gold Glow */}
  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-transparent to-transparent"></div>

  {/* Hero Content */}
  <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-yellow-400 tracking-[8px] uppercase text-sm mb-4"
    >
      SHASHI VISUALS
    </motion.p>

    <motion.h1
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="
        text-5xl
        md:text-7xl
        lg:text-8xl
        font-bold
        tracking-[6px]
        uppercase
        text-white
        drop-shadow-[0_0_25px_rgba(250,204,21,0.35)]
      "
    >
      SHASHIDHAR REDDY
    </motion.h1>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="
        text-yellow-400
        text-xl
        md:text-3xl
        mt-6
        font-semibold
      "
    >
      Product • Jewellery • Commercial Photographer
    </motion.p>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="
        text-gray-200
        mt-6
        max-w-3xl
        text-lg
        md:text-xl
      "
    >
      Creating premium visual experiences for brands, jewellery, and commercial campaigns.
    </motion.p>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
      className="mt-10 flex gap-5 flex-wrap justify-center"
    >

      <a
        href="#portfolio"
        className="
          border-2
          border-yellow-400
          text-yellow-400
          px-8
          py-4
          rounded-full
          hover:bg-yellow-400
          hover:text-black
          hover:shadow-[0_0_35px_rgba(250,204,21,0.8)]
          transition-all
          duration-500
        "
      >
        View Portfolio
      </a>

      <a
        href="#contact"
        className="
          bg-yellow-400
          text-black
          px-8
          py-4
          rounded-full
          hover:scale-105
          hover:shadow-[0_0_35px_rgba(250,204,21,0.8)]
          transition-all
          duration-500
        "
      >
        Contact Me
      </a>

    </motion.div>

  </div>

  {/* Slider Indicators */}
  <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-3 z-20">
    {images.map((_, index) => (
      <div
        key={index}
        className={`w-3 h-3 rounded-full ${
          currentImage === index
            ? "bg-yellow-400"
            : "bg-white/40"
        }`}
      />
    ))}
  </div>

  {/* Scroll Indicator */}
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-yellow-400 animate-bounce text-3xl">
    ↓
  </div>

</section>

);
}
