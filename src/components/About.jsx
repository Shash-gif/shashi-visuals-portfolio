import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-black text-white pt-32 pb-16 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            text-4xl
            md:text-5xl
            text-center
            font-bold
            text-yellow-400
            mb-12
            tracking-wide
          "
        >
          ABOUT ME
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <img
              src="/images_portfolio/profile_photo.jpeg"
              alt="Shashidhar"
              className="
                rounded-3xl
                shadow-2xl
                border
                border-yellow-400
                max-h-[500px]
                object-cover
              "
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h3
              className="
                text-yellow-400
                text-2xl
                md:text-3xl
                mb-5
              "
            >
              Product • Jewellery • Commercial Photographer
            </h3>

            <p
              className="
                text-gray-300
                leading-7
                text-base
                md:text-lg
              "
            >
              Professional photographer with 6+ years of experience
              creating premium product photography, jewellery campaigns,
              commercial visuals and digital marketing content.
            </p>

            <p
              className="
                text-gray-400
                mt-4
                leading-7
              "
            >
              Passionate about transforming ideas into powerful visual
              stories that elevate brands and create lasting impressions.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div
                className="
                  bg-zinc-900
                  rounded-2xl
                  p-5
                  text-center
                  border
                  border-yellow-400/10
                "
              >
                <h4 className="text-3xl font-bold text-yellow-400">
                  6+
                </h4>
                <p className="text-gray-400 mt-2 text-sm">
                  Years Experience
                </p>
              </div>

              <div
                className="
                  bg-zinc-900
                  rounded-2xl
                  p-5
                  text-center
                  border
                  border-yellow-400/10
                "
              >
                <h4 className="text-3xl font-bold text-yellow-400">
                  100+
                </h4>
                <p className="text-gray-400 mt-2 text-sm">
                  Projects
                </p>
              </div>

              <div
                className="
                  bg-zinc-900
                  rounded-2xl
                  p-5
                  text-center
                  border
                  border-yellow-400/10
                "
              >
                <h4 className="text-3xl font-bold text-yellow-400">
                  50+
                </h4>
                <p className="text-gray-400 mt-2 text-sm">
                  Happy Clients
                </p>
              </div>

              <div
                className="
                  bg-zinc-900
                  rounded-2xl
                  p-5
                  text-center
                  border
                  border-yellow-400/10
                "
              >
                <h4 className="text-3xl font-bold text-yellow-400">
                  1000+
                </h4>
                <p className="text-gray-400 mt-2 text-sm">
                  Photos Delivered
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}