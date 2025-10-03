import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lightbulb, Target, Handshake } from "lucide-react"; // icons
import heroVideo from "../../assets/homeBackground.mp4";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
  viewport: { once: true },
});

const Hero = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />

        <div className="relative max-w-7xl mx-auto px-4 py-32 text-center text-white">
          <motion.div
            {...fadeUp()}
            className="inline-block bg-white/90 text-gray-900 rounded-2xl px-6 py-2 text-2xl font-bold tracking-wide shadow-md"
          >
            AiVonix
          </motion.div>

          <motion.h1
            {...fadeUp(0.3)}
            className="mt-6 text-4xl md:text-6xl font-light leading-tight"
          >
            Experience the real <br />
            <span className="font-semibold bg-gradient-to-r from-blue-400 to-teal-300 bg-clip-text text-transparent">
              Software Transformation
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.5)}
            className="mt-6 text-base md:text-lg text-white/80 max-w-2xl mx-auto"
          >
            Experience premium software solutions crafted to optimise processes
            and accelerate growth.
          </motion.p>

          <motion.div
            {...fadeUp(0.7)}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/contact"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-400 text-white rounded-lg font-medium shadow-lg hover:scale-105 transition-transform"
            >
              Contact Us
            </Link>
            <Link
              to="/services"
              className="px-6 py-3 border border-white/30 rounded-lg text-white hover:bg-white/10 transition"
            >
              Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Company Intro Section */}
      <section className="relative bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            {...fadeUp()}
            className="text-3xl md:text-5xl font-bold text-gray-900"
          >
            AiVonix
          </motion.h2>
          <motion.p
            {...fadeUp(0.3)}
            className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto"
          >
            We are a technology-driven IT company committed to delivering
            next-gen digital solutions. With deep expertise in software, AI, and
            analytics, we empower businesses to stay competitive, efficient, and
            future-ready.
          </motion.p>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          {/* Vision */}
          <motion.div
            {...fadeUp(0.2)}
            className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition-transform hover:scale-105"
          >
            <Lightbulb className="w-12 h-12 text-blue-500 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-900">Our Vision</h3>
            <p className="mt-4 text-gray-600">
              To become a trusted global partner in driving digital innovation
              and intelligent transformation for businesses across industries.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            {...fadeUp(0.4)}
            className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition-transform hover:scale-105"
          >
            <Target className="w-12 h-12 text-teal-500 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-900">Our Mission</h3>
            <ul className="mt-4 text-gray-600 list-disc list-inside space-y-2 text-left">
              <li>
                Deliver cutting-edge technology solutions that create measurable
                business value.
              </li>
              <li>
                Simplify complexity through innovation, automation, and
                intelligence.
              </li>
              <li>
                Build long-lasting client relationships based on trust,
                excellence, and success.
              </li>
            </ul>
          </motion.div>

          {/* Core Values */}
          <motion.div
            {...fadeUp(0.6)}
            className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition-transform hover:scale-105"
          >
            <Handshake className="w-12 h-12 text-purple-500 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-900">Core Values</h3>
            <ul className="mt-4 text-gray-600 list-disc list-inside space-y-2 text-left">
              <li>
                <strong>Innovation</strong> – Pioneering ideas that drive
                growth.
              </li>
              <li>
                <strong>Integrity</strong> – Transparency and trust in
                everything we do.
              </li>
              <li>
                <strong>Excellence</strong> – Striving for perfection in
                solutions and service.
              </li>
              <li>
                <strong>Collaboration</strong> – Working hand-in-hand with
                clients as partners.
              </li>
            </ul>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Hero;
