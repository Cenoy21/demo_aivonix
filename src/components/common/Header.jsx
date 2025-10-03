import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../../assets/logo.jpg";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sticky shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`bg-white sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      {/* Top info bar */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-100 text-gray-600 text-sm px-4 py-2 flex justify-between items-center"
      >
        <div className="hidden md:flex gap-6">
          <Link className="hover:text-sky-600 transition" to="/">
            Home
          </Link>
          <Link className="hover:text-sky-600 transition" to="/services">
            Services
          </Link>
          <Link className="hover:text-sky-600 transition" to="/about">
            About Us
          </Link>
          <Link className="hover:text-sky-600 transition" to="/contact">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:block">info@aivonix.com</span>
          <Link
            to="/signin"
            className="hidden sm:inline-block hover:text-sky-600 transition"
          >
            Sign in
          </Link>
          <Link
            to="/contact"
            className="px-3 py-1 bg-sky-500 hover:bg-sky-600 transition text-white rounded-lg text-sm shadow-sm"
          >
            Contact Us
          </Link>
        </div>
      </motion.div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="AiVonix Logo"
              className="h-10 w-auto rounded-lg shadow-sm"
            />
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          {["Home", "Services", "About", "Contact"].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="hover:text-sky-600 transition"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Drawer with animation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-50 border-t shadow-inner"
          >
            <nav className="flex flex-col p-4 gap-3 text-gray-700">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                Home
              </Link>
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                Services
              </Link>
              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                Contact
              </Link>
              <Link
                to="/signin"
                className="mt-2 px-3 py-2 border rounded-md hover:bg-gray-100 transition"
                onClick={() => setOpen(false)}
              >
                Sign in
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
