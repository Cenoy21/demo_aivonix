import Loader from "../components/common/Loader";
import { useEffect, useState } from "react";

const About = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
          About Us
        </h1>
        <p className="text-gray-600 leading-relaxed mb-4">
          At <span className="font-semibold text-sky-600">AIvonix</span>, we
          envision a world where technology works effortlessly for everyone. We
          are a team of forward-thinking innovators, developers, and strategists
          dedicated to helping businesses navigate the future of digital
          transformation.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          We believe that by combining human creativity with cutting-edge
          technology, we can unlock new opportunities and achieve extraordinary
          results. Our purpose is to build the intelligent solutions you need
          today to succeed tomorrow.
        </p>
        <p className="text-gray-600 leading-relaxed">
          With expertise in software development, AI-driven solutions, and IT
          consultation, we deliver solutions that are scalable, efficient, and
          future-ready.
        </p>
      </section>
    </>
  );
};

export default About;
