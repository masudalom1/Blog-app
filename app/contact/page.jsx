export default function Contact() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white min-h-screen">
     
      <div className="max-w-3xl w-full">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        <p className="text-lg text-gray-300 mb-10">
          Have questions, suggestions, or just want to say hi?  
          Fill out the form below and we’ll get back to you as soon as possible.
        </p>

        {/* Contact Form */}
        <form className="bg-gray-800 p-8 rounded-2xl shadow-lg space-y-6 text-left">
          <div>
            <label className="block mb-2 text-gray-400">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-400">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-400">Message</label>
            <textarea
              placeholder="Write your message..."
              rows="5"
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition duration-300"
          >
            Send Message
          </button>
        </form>

        {/* Extra Info */}
        <div className="mt-10 text-gray-400">
          <p>📧 Email: support@myblog.com</p>
          <p>📍 Location: Guwahati, Assam, India</p>
        </div>
      </div>
    </section>
  );
}
