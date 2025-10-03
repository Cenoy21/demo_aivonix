import React from "react";

const items = [
  { id: "01", title: "Consulting", desc: "Strategy, architecture & planning." },
  { id: "02", title: "Development", desc: "Full stack developers & delivery." },
  { id: "03", title: "Cloud & DevOps", desc: "Scale, CI/CD & SRE." },
  { id: "04", title: "Support", desc: "Managed services and SLAs." },
];

const ServicesGrid = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-gray-800 mb-2">
          Driving Success Through Software Innovation
        </h2>
        <p className="text-gray-500 mb-10">
          Empowering Enterprises to Achieve New Milestones
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it) => (
            <div
              key={it.id}
              className="p-6 border rounded-lg hover:shadow-lg transition"
            >
              <div className="text-2xl font-semibold text-gray-400">
                {it.id}
              </div>
              <h3 className="text-lg mt-3 font-medium">{it.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
