import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white font-bold text-xl mb-4 tracking-wide">
            AiVonix
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Experience the real software transformation with premium solutions
            designed for innovation, efficiency, and growth.
          </p>
          <div className="mt-4 flex items-center text-gray-400 text-sm">
            <MapPin className="w-4 h-4 mr-2 text-teal-400" />
            London, UK
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {[
              { label: "Home", path: "/" },
              { label: "Services", path: "/services" },
              { label: "About Us", path: "/about" },
              { label: "Contact", path: "/contact" },
            ].map((link, i) => (
              <li key={i}>
                <Link
                  to={link.path}
                  className="hover:text-teal-400 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h4 className="text-white font-semibold mb-4 text-lg">Contact</h4>
          <div className="flex items-center text-sm text-gray-400 mb-3">
            <Mail className="w-4 h-4 mr-2 text-teal-400" />
            info@aivonix.com
          </div>
          <div className="flex items-center text-sm text-gray-400">
            <Phone className="w-4 h-4 mr-2 text-teal-400" />
            +44 20 1234 5678
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
        className="border-t border-gray-800 py-5 text-center text-sm text-gray-500"
      >
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-white">AiVonix</span>. All rights
        reserved.
      </motion.div>
    </footer>
  );
};

export default Footer;
