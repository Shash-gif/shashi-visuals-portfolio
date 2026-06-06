import { motion } from "framer-motion";

const services = [
{
icon: "📸",
title: "Product Photography",
desc: "Premium product images crafted for brands, e-commerce and advertising campaigns."
},
{
icon: "💎",
title: "Jewellery Photography",
desc: "Luxury jewellery visuals with precision lighting and premium retouching."
},
{
icon: "🎬",
title: "Commercial Photography",
desc: "Professional campaigns and storytelling visuals for modern brands."
},
{
icon: "📱",
title: "Digital Content",
desc: "Creative content for social media marketing and online promotions."
}
];

export default function Services() {
return ( <section
   id="services"
   className="bg-zinc-950 py-24 px-6"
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
Services
</motion.h2>


  <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">

    {services.map((service, index) => (
      <motion.div
        key={index}
        initial={{
          opacity: 0,
          y: 50,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        whileHover={{
          y: -10,
          scale: 1.03,
        }}
        transition={{
          duration: 0.4,
        }}
        viewport={{ once: true }}
        className="
          bg-black
          border
          border-yellow-400/20
          rounded-3xl
          p-8
          text-center
          hover:border-yellow-400
          hover:shadow-[0_0_30px_rgba(250,204,21,0.2)]
          transition-all
          duration-500
        "
      >

        <div className="text-5xl mb-5">
          {service.icon}
        </div>

        <h3
          className="
            text-yellow-400
            text-2xl
            font-semibold
            mb-4
          "
        >
          {service.title}
        </h3>

        <p
          className="
            text-gray-400
            leading-7
          "
        >
          {service.desc}
        </p>

      </motion.div>
    ))}

  </div>
</section>


);
}
