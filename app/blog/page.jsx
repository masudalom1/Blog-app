"use client"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

// Sample posts
const BLOG_POSTS = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    date: "2025-09-20",
    description: "A beginner-friendly guide to creating your first Next.js project, routing, and pages.",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=60&auto=format&fit=crop",
    category: "Next.js"
  },
  {
    id: "2",
    title: "Mastering Tailwind CSS",
    date: "2025-08-12",
    description: "Tips and patterns to build beautiful and responsive UIs with Tailwind CSS.",
    imageUrl: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=1200&q=60&auto=format&fit=crop",
    category: "CSS"
  },
  {
    id: "3",
    title: "Organizing Coding Projects",
    date: "2025-07-03",
    description: "Folder structure and workflow to stay productive in web development projects.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=60&auto=format&fit=crop",
    category: "Workflow"
  },
  {
    id: "4",
    title: "Introduction to React Hooks",
    date: "2025-06-15",
    description: "Learn how to use useState, useEffect, and custom hooks in React apps.",
    imageUrl: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVhY3R8ZW58MHx8MHx8fDA%3D",
    category: "React"
  },
]

// Category colors
const CATEGORY_COLORS = {
  "Next.js": "bg-indigo-400 text-black",
  "CSS": "bg-teal-400 text-black",
  "React": "bg-cyan-400 text-black",
  "Workflow": "bg-orange-400 text-black",
  "Default": "bg-gray-400 text-black"
}

export default function BlogPage() {
  const router = useRouter()

  return (
    <>
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-white">
      
      {/* 🔙 Back Button */}
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center text-blue-400 hover:text-blue-300 transition"
      >
        ← Back
      </button>

      <h1 className="text-4xl font-bold mb-10 text-center">Latest Blog Posts</h1>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post, index) => {
          const categoryClass =
            post.category && CATEGORY_COLORS[post.category]
              ? CATEGORY_COLORS[post.category]
              : CATEGORY_COLORS["Default"]

          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -6 }}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-lg cursor-pointer transition-transform"
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                {post.category && (
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full mb-3 inline-block ${categoryClass}`}
                  >
                    {post.category}
                  </span>
                )}
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <time className="text-sm text-gray-400 block mb-3">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
                <p className="text-gray-300 text-sm">{post.description}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
     
    </section>
     <Footer/>
     </>
  )
}
