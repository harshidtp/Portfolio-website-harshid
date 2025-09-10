import React from 'react'
import { motion } from 'framer-motion'
import assets from '../assets/assets'

function Products() {
  const projects = [
    {
      id: 1,
      name: "Watercraft",
      desc: "A mineral water company.",
      img: assets.watercraft,
      link: "https://watrecraft.vercel.app/"
    },
    {
      id: 2,
      name: "Customer Dashboard",
      desc: "React + Supabase app for managing customers, transactions, and reports.",
      img: assets.logs,
      link: "https://truck-log-alpha.vercel.app/"
    },
    {
      id: 3,
      name: "Herbs Website",
      desc: "a website for herbalist",
      img: assets.herbs,
      link: "https://herbs-website-wheat.vercel.app"
    },
  ]

  return (
    <div id="projects" className="py-46 px-4 sm:px-8 lg:px-20">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white">
        My Projects
      </h2>

      {/* Responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            className="bg-white dark:bg-gray-900 shadow-lg rounded-xl overflow-hidden flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{
              scale: 1.05,
              y: -10,
              boxShadow: "0px 12px 30px rgba(0,0,0,0.2)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Full Image */}
            <motion.img
              src={project.img}
              alt={project.name}
              className="w-full h-56 sm:h-64 lg:h-72 object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            />

            <div className="p-6">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white mb-2">
                {project.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-4">
                {project.desc}
              </p>
              {/* Button */}
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Products
