import React from "react";
import { motion } from "framer-motion";
import assets, { infoList } from "../assets/assets"; // ✅ make sure infoList is exported from assets.js

const AboutSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="about"
      className="w-full py-10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-20">
        {/* Small heading */}
        <motion.h4
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center font-Ovo mb-2 text-lg"
        >
          Introduction
        </motion.h4>

        {/* Main heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center text-5xl"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row items-center gap-20 my-20"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-64 sm:w-80 rounded-3xl"
          >
            <img
              src={assets.about_img} // ✅ ensure this exists
              alt="user"
              className="w-full rounded-3xl object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Text + Info cards */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <p className="mb-10 max-w-2xl font-ovo mx-auto lg:mx-0">
            <span className="font-extrabold text-amber-600">
                I’m Harshid Thazheparamban,
              </span>{" "}
              a creative and self-taught web developer with a strong passion for
              crafting visually engaging and user-friendly digital experiences.
              With over two years of freelance experience, I’ve designed and
              developed responsive websites using WordPress, Figma, HTML, CSS,
              and JavaScript, while also experimenting with React.js and Next.js
              to build modern, interactive interfaces. My journey into
              programming started out of curiosity and has grown into a deep
              commitment to continuous learning and problem-solving. Holding a
              Master’s in Marketing Management from the University of Derby and
              a Bachelor’s in Commerce, I combine technical expertise with a
              solid understanding of marketing, consumer behaviour, and brand
              strategy. This unique blend allows me to not only build websites
              that work seamlessly but also design them to connect meaningfully
              with audiences.
            </p>

            {/* Info cards */}
            <motion.ul
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto lg:mx-0"
            >
              {infoList.map(({ icon, iconDark, title, description }, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="
                    border border-gray-200 dark:border-white/25
                    rounded-xl p-5
                    bg-white/60 dark:bg-white/5 backdrop-blur
                    hover:bg-white/80 dark:hover:bg-white/10
                    hover:-translate-y-[2px] hover:shadow-md
                    transition duration-300
                    text-left
                  "
                >
                  <img
                    src={icon} // ✅ if you need dark mode icons, you can swap with iconDark
                    alt={title}
                    className="w-7 h-7"
                    loading="lazy"
                  />
                  <h3 className="mt-3 mb-2 font-semibold text-gray-800 dark:text-white">
                    {title}
                  </h3>
                  <p className="text-sm sm:text-[0.95rem] leading-relaxed text-gray-700 dark:text-white/80">
                    {description}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AboutSection;

