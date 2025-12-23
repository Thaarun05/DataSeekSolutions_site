import { motion } from "framer-motion";
import { Link } from "wouter";
import { Database, Zap, Compass, Brain } from "lucide-react";

const serviceOverview = [
  {
    title: "Data Management",
    tagline: "Make data an enterprise asset",
    icon: Database,
    anchor: "data-management",
  },
  {
    title: "Integrations",
    tagline: "Connect systems and applications seamlessly",
    icon: Zap,
    anchor: "integrations",
  },
  {
    title: "Strategy and Advising",
    tagline: "Practical strategies to turn your data into business value",
    icon: Compass,
    anchor: "strategy-and-advising",
  },
  {
    title: "AI Solutions",
    tagline: "Apply AI to automate and optimize decisions.",
    icon: Brain,
    anchor: "ai-solutions",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#031A37] mb-4">
            Discover DataSeek Solutions's Information Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceOverview.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#031A37] to-[#052448] flex items-center justify-center text-white mb-4">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#031A37] mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {service.tagline}
              </p>
              <Link href={`/services#${service.anchor}`}>
                <a className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors">
                  Learn More →
                </a>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
