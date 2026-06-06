import { motion } from "framer-motion";

const images = [
"/images_portfolio/port7.jpeg",
"/images_portfolio/port2.jpeg",
"/images_portfolio/port3.jpeg",
"/images_portfolio/port4.jpeg",
"/images_portfolio/port5.jpeg",
"/images_portfolio/port8.jpeg",
];

export default function Gallery() {
return ( <section
   id="portfolio"
   className="bg-black py-24 px-6"
 >
<motion.h2
initial={{ opacity: 0, y: 50 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
className="
text-center
text-5xl
md:text-6xl
font-bold
text-yellow-400
mb-16
"
>
STREET CHRONICLES
</motion.h2>

```
  <div className="columns-1 md:columns-2 lg:columns-3 gap-6 max-w-7xl mx-auto">

    {images.map((img, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: index * 0.1,
        }}
        viewport={{ once: true }}
        className="
          mb-6
          break-inside-avoid
          overflow-hidden
          rounded-3xl
          border
          border-yellow-400/10
          hover:border-yellow-400/40
          hover:shadow-[0_0_35px_rgba(250,204,21,0.25)]
          transition-all
          duration-500
        "
      >
        <img
          src={img}
          alt={`Portfolio ${index + 1}`}
          className="
            w-full
            h-auto
            block
            transition-all
            duration-700
            hover:scale-105
            cursor-pointer
          "
        />
      </motion.div>
    ))}

  </div>
</section>

);
}
