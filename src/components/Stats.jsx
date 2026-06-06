import { motion } from "framer-motion";

const stats = [
{
number: "100+",
title: "Projects Completed",
},
{
number: "50+",
title: "Happy Clients",
},
{
number: "5+",
title: "Years Experience",
},
];

export default function Stats() {
return ( <section className="bg-zinc-950 py-24 px-6">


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
    Achievements
  </motion.h2>

  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

    {stats.map((stat, index) => (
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
        transition={{
          duration: 0.6,
          delay: index * 0.2,
        }}
        viewport={{ once: true }}
        whileHover={{
          y: -8,
          scale: 1.03,
        }}
        className="
          bg-black
          border
          border-yellow-400/20
          rounded-3xl
          p-10
          text-center
          hover:border-yellow-400
          hover:shadow-[0_0_30px_rgba(250,204,21,0.2)]
          transition-all
          duration-500
        "
      >

        <h2
          className="
            text-6xl
            md:text-7xl
            font-bold
            text-yellow-400
            mb-4
          "
        >
          {stat.number}
        </h2>

        <p
          className="
            text-white
            text-lg
            tracking-wide
          "
        >
          {stat.title}
        </p>

      </motion.div>
    ))}

  </div>

</section>


);
}
