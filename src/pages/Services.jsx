import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Smartphone,
  Building2,
  Lightbulb,
  Bot,
  Brain,
} from "lucide-react";
import Loader from "../components/common/Loader";

const services = [
  {
    icon: <Cpu className="h-10 w-10 text-sky-500" />,
    title: "Web Development",
    desc: "Custom websites and scalable web apps built with the latest frameworks to engage and convert.",
    benefits: ["Responsive UI/UX", "SEO Optimized", "High Performance"],
  },
  {
    icon: <Smartphone className="h-10 w-10 text-green-500" />,
    title: "Mobile App Development",
    desc: "Native and cross-platform apps that deliver seamless experiences on iOS and Android.",
    benefits: [
      "Cross-platform Expertise",
      "Intuitive Interfaces",
      "App Store Deployment",
    ],
  },
  {
    icon: <Building2 className="h-10 w-10 text-purple-500" />,
    title: "ERP Solutions",
    desc: "Flexible ERP systems to streamline and manage resources, finance, and operations.",
    benefits: [
      "Custom Modules",
      "Scalable Architecture",
      "Business Automation",
    ],
  },
  {
    icon: <Lightbulb className="h-10 w-10 text-yellow-500" />,
    title: "IT Consultation",
    desc: "Strategic guidance to align your IT infrastructure with business goals and future needs.",
    benefits: ["Cost Optimization", "Cloud Strategy", "Security Advisory"],
  },
  {
    icon: <Bot className="h-10 w-10 text-pink-500" />,
    title: "RPA Solutions",
    desc: "Automate repetitive tasks and boost efficiency with intelligent process automation.",
    benefits: [
      "Reduce Manual Work",
      "Cut Operational Costs",
      "Increase Productivity",
    ],
  },
  {
    icon: <Brain className="h-10 w-10 text-indigo-500" />,
    title: "Custom AI Agents",
    desc: "Leverage AI to optimize operations, decision-making, and customer engagement.",
    benefits: ["NLP & Chatbots", "Predictive Analytics", "AI-driven Insights"],
  },
];

const projects = [
  {
    name: "Project Alpha",
    desc: "AI-driven workflow platform integrating analytics for better decision-making.",
    challenge: "Client struggled with managing multiple workflows manually.",
    solution:
      "Developed a centralized web platform with AI analytics dashboards.",
    outcome: "Reduced operational overhead by 40% and improved efficiency.",
  },
  {
    name: "Project Beta",
    desc: "Mobile-first customer engagement app with RPA-powered backend.",
    challenge: "Customer support was slow and inconsistent.",
    solution:
      "Built an app with integrated RPA automation to streamline responses.",
    outcome: "Response times improved by 65%, boosting customer satisfaction.",
  },
  {
    name: "Project Gamma",
    desc: "End-to-end ERP implementation for a multinational enterprise.",
    challenge: "Finance, HR, and supply chain were fragmented.",
    solution: "Deployed a scalable ERP with cross-department integration.",
    outcome: "Achieved unified operations across 12 global offices.",
  },
  {
    name: "Project Delta",
    desc: "Custom AI agent for real-time customer support and recommendations.",
    challenge: "Client needed personalized, real-time engagement.",
    solution:
      "Developed AI agent with NLP and predictive recommendation engine.",
    outcome: "Increased conversion rates by 28% within 6 months.",
  },
];

const Services = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* Our Services */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 text-center"
      >
        Our Services
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
          >
            <div className="mb-3">{s.icon}</div>
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
            <ul className="mt-3 text-sm text-gray-500 space-y-1">
              {s.benefits.map((b, idx) => (
                <li key={idx}>• {b}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Our Projects */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center"
      >
        Featured Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 border rounded-xl bg-white shadow-sm hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-sky-600">{p.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{p.desc}</p>
            <div className="mt-3 space-y-1 text-sm">
              <p>
                <span className="font-semibold">Challenge:</span> {p.challenge}
              </p>
              <p>
                <span className="font-semibold">Solution:</span> {p.solution}
              </p>
              <p>
                <span className="font-semibold">Outcome:</span> {p.outcome}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Why Choose Us */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Why Choose <span className="text-sky-600">AIvonix</span>?
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-8 text-gray-600">
          <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
            ✅ End-to-End IT Solutions
          </div>
          <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
            ✅ Expertise in AI & Automation
          </div>
          <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
            ✅ Scalable & Secure Development
          </div>
          <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
            ✅ Tailored to Your Business Needs
          </div>
          <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
            ✅ Dedicated Support & Maintenance
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Services;
