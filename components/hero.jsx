"use client"
import { motion } from "framer-motion"
import React from "react"

function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-extrabold mb-6"
      >
        Masud&apos;s <span className="text-indigo-400">Tech & Life</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8"
      >
        Sharing my journey in <span className="text-indigo-400">coding</span> & 
        <span className="text-indigo-400"> development</span>. Stay updated with blogs, tips & resources 
      </motion.p>

      {/* Email Subscription */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="flex w-full max-w-md"
      >
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-3 rounded-l-lg borde border-black focus:ring-2 focus:ring-indigo-400 outline-none text-white"
        />
        <button className="px-6 py-3 bg-indigo-500 hover:bg-indigo-800 rounded-r-lg font-semibold transition">
          Subscribe
        </button>
      </motion.div>
    </section>
  )
}

export default Hero
