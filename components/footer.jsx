import React from "react"
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutubeSquare } from "react-icons/fa"


// Footer component
export default function Footer() {
   const SOCIAL_LINKS = [
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61581150892508", icon: <FaFacebookF /> },
    { name: "Instagram", url: "https://www.instagram.com/engineers_ecosystem?igsh=dzhtczN5aG9qMWhs", icon: <FaInstagram /> },
    { name: "Youtube", url: "https://www.youtube.com/@MasudsTechLife", icon: <FaYoutubeSquare /> },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-8">
        {/* Logo */}
        <div className="flex flex-col items-center sm:items-start">
          <h1 className="text-2xl font-bold text-white mb-1">Masud's tech & life</h1>
          <p className="text-gray-400 text-sm">Sharing knowledge and ideas every day</p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-gray-400 text-sm">
          <div>
            <h3 className="font-semibold text-white mb-2">Company</h3>
            <ul>
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Resources</h3>
            <ul>
              <li><a href="#" className="hover:text-white transition-colors">Docs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Support</h3>
            <ul>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex flex-col items-center sm:items-end mt-4 sm:mt-0">
          <div className="flex space-x-4">
            {SOCIAL_LINKS.map(link => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors text-2xl"
                title={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-gray-400 text-sm text-center sm:text-left max-w-6xl mx-auto px-4">
         Masud's tech & life. All rights reserved.
      </div>
    </footer>
  )
}
