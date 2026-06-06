import { motion } from "framer-motion";

export default function Contact() {
return ( <section
   id="contact"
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
text-yellow-400
font-bold
mb-4
"
>
Let's Work Together
</motion.h2>

```
  <motion.p
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay: 0.3 }}
    viewport={{ once: true }}
    className="
      text-center
      text-gray-400
      mb-12
      text-lg
    "
  >
    Ready to create stunning visuals for your brand?
  </motion.p>

  <div className="max-w-3xl mx-auto">

    <motion.form
      action="https://formspree.io/f/mzdqdkzp"
      method="POST"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="
        space-y-6
        bg-zinc-950
        p-8
        rounded-3xl
        border
        border-yellow-400/20
        shadow-[0_0_25px_rgba(250,204,21,0.08)]
      "
    >

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="
          w-full
          p-4
          bg-black
          border
          border-yellow-400/30
          rounded-xl
          text-white
          focus:outline-none
          focus:border-yellow-400
          transition-all
        "
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        required
        className="
          w-full
          p-4
          bg-black
          border
          border-yellow-400/30
          rounded-xl
          text-white
          focus:outline-none
          focus:border-yellow-400
        "
      />

      <textarea
        name="message"
        rows="6"
        placeholder="Tell me about your project..."
        required
        className="
          w-full
          p-4
          bg-black
          border
          border-yellow-400/30
          rounded-xl
          text-white
          focus:outline-none
          focus:border-yellow-400
        "
      />

      <button
        type="submit"
        className="
          w-full
          bg-yellow-400
          text-black
          p-4
          rounded-xl
          font-bold
          hover:scale-[1.02]
          hover:shadow-[0_0_35px_rgba(250,204,21,0.7)]
          transition-all
          duration-500
        "
      >
        Send Message
      </button>

    </motion.form>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      viewport={{ once: true }}
      className="
        mt-12
        flex
        flex-col
        md:flex-row
        justify-center
        gap-6
        text-center
      "
    >

      <a
        href="mailto:shashidharreddy0597@gmail.com"
        className="
          border
          border-yellow-400/30
          rounded-xl
          px-6
          py-4
          hover:border-yellow-400
          hover:text-yellow-400
          hover:shadow-[0_0_20px_rgba(250,204,21,0.3)]
          transition-all
        "
      >
        📧 Email
      </a>

      <a
        href="https://www.instagram.com/_visionimpact_?igsh=MTl5ZmJ6Z3VqcnZlZg=="
        target="_blank"
        rel="noreferrer"
        className="
          border
          border-yellow-400/30
          rounded-xl
          px-6
          py-4
          hover:border-yellow-400
          hover:text-yellow-400
          hover:shadow-[0_0_20px_rgba(250,204,21,0.3)]
          transition-all
        "
      >
        📸 Instagram
      </a>

      <a
        href="https://wa.me/919640954263"
        target="_blank"
        rel="noreferrer"
        className="
          border
          border-yellow-400/30
          rounded-xl
          px-6
          py-4
          hover:border-yellow-400
          hover:text-yellow-400
          hover:shadow-[0_0_20px_rgba(250,204,21,0.3)]
          transition-all
        "
      >
        💬 WhatsApp
      </a>

    </motion.div>

  </div>
</section>


);
}
