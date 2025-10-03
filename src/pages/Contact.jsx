import { motion } from "framer-motion";
import contactVideo from "../assets/homeBackground.mp4"; // replace with your video
import Loader from "../components/common/Loader";
import { useState, useEffect } from "react";

const Contact = () => {
  const [loading, setLoading] = useState(true);

  const handleEmail = (e) => {
    e.preventDefault();
    const subject = "Contact from AiVonix Website";
    const body = `Hello, I would like to get in touch.`;
    window.location.href = `mailto:info@aivonix.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const phone = "+447887999227";
    const message = "Hello, I would like to know more about your services.";
    window.open(
      `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <section className="relative w-full h-max flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={contactVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay (darken for readability) */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-white">
        {/* Left Side - Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold">Let’s Talk</h1>
          <p className="text-white/80 text-lg">
            Have a project in mind? We’d love to hear from you. Reach out to us
            for collaborations, services, or just to say hello!
          </p>
          <div className="space-y-3 text-white/90">
            <p>📧 info@aivonix.com</p>
            <p>📞 +44 7887 999227</p>
            <p>📍 London, United Kingdom</p>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="p-8 rounded-2xl bg-white/30 backdrop-blur-md shadow-2xl space-y-5 text-white"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Contact Number"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition"
            />
          </div>
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-sky-500 outline-none transition"
          ></textarea>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEmail}
              className="flex-1 px-6 py-3 bg-sky-500 text-white font-medium rounded-lg shadow-md hover:bg-sky-600 transition"
            >
              📧 Send Email
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWhatsApp}
              className="flex-1 px-6 py-3 bg-green-500 text-white font-medium rounded-lg shadow-md hover:bg-green-600 transition"
            >
              💬 WhatsApp
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
