import { motion } from "framer-motion";

export default function FeaturedProjects() {
return ( <section
   id="featured"
   className="bg-zinc-950 py-24 px-6"
 >
<motion.h2
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
viewport={{ once: true }}
className="text-5xl text-center text-yellow-400 mb-20"
>
Featured Work
</motion.h2>
<div className="max-w-7xl mx-auto">

    {/* JEWELLERY */}
    <h3 className="text-3xl text-yellow-400 font-bold mb-8">
      Jewellery & Luxury
    </h3>

    <div className="grid md:grid-cols-3 gap-6 mb-20">

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/jewellery1.jpeg"
          alt="Jewellery 1"
          className="w-full object-contain"
        />
      </div>

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/jewellery2.jpeg"
          alt="Jewellery 2"
          className="w-full object-contain"
        />
      </div>

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/jewellery3.jpeg"
          alt="Jewellery 3"
          className="w-full object-contain"
        />
      </div>

    </div>

    {/* LIFESTYLE */}
    <h3 className="text-3xl text-yellow-400 font-bold mb-8">
      Fashion & Lifestyle
    </h3>

    <div className="grid md:grid-cols-3 gap-6 mb-20">

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/fa1.jpeg"
          alt="Lifestyle 1"
          className="w-full object-contain"
        />
      </div>

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/fa2.jpeg"
          alt="Lifestyle 2"
          className="w-full object-contain"
        />
      </div>

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/fa3.jpeg"
          alt="Lifestyle 3"
          className="w-full object-contain"
        />
      </div>

    </div>

    {/* FOOD */}
    <h3 className="text-3xl text-yellow-400 font-bold mb-8">
      Food Stories
    </h3>

    <div className="grid md:grid-cols-3 gap-6">

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/food1.jpeg"
          alt="Food 1"
          className="w-full object-contain"
        />
      </div>

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/food2.jpeg"
          alt="Food 2"
          className="w-full object-contain"
        />
      </div>

      <div className="overflow-hidden rounded-3xl bg-black border border-yellow-400/20">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          src="/images_portfolio/Screenshot 2026-06-06 145139.png"
          alt="Food 3"
          className="w-full object-contain"
        />
      </div>

    </div>

  </div>
</section>

);
}
