import React from "react"

function About() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen px-6">
        
      <div className="max-w-3xl">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6">About Our Blog</h1>

        {/* Intro Text */}
        <p className="text-lg text-gray-300 leading-relaxed mb-8">
          Welcome to <span className="text-white font-semibold">Masud's tech & life</span> — 
          a place where knowledge meets curiosity.  
          Our mission is to share insights, tutorials, and updates that 
          make learning and exploring new ideas simple and engaging.
        </p>

        {/* How Blog Helps Section */}
        <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">How This Blog Helps You</h2>
          <ul className="text-left space-y-3 text-gray-300">
            <li>✔ Stay updated with the latest tech, trends, and news</li>
            <li>✔ Learn with easy-to-follow tutorials and guides</li>
            <li>✔ Explore practical tips for coding, design, and productivity</li>
            <li>✔ Build knowledge step by step, no matter your experience level</li>
          </ul>
        </div>

        {/* Closing Note */}
        <p className="mt-8 text-gray-400">
          Whether you’re just starting your journey or looking to sharpen your skills,  
          <span className="text-white font-semibold"> Masud's tech & life </span> is here to help you grow.  
        </p>
      </div>
    </section>
  )
}

export default About
