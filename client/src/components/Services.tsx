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

const detailedServices = [
  {
    title: "Data Management",
    description: "We specialize in Master Data Management (MDM) to ensure your business operates with a single, trusted view of its business critical data. Using Reltio MDM, we unify and cleanse fragmented information across systems, eliminating duplicates and inconsistencies. This gives your teams access to accurate, real-time, and governed data that drives better decisions, improves compliance, and supports seamless integrations across the enterprise.",
    anchor: "data-management",
  },
  {
    title: "Integrations",
    description: "We connect applications and systems so your data moves seamlessly across the enterprise. Using platforms like Workato and Informatica, we design integrations that eliminate silos, automate workflows, and ensure consistent, real-time data flow. The result is a connected ecosystem where your tools, teams, and processes work together without friction.",
    anchor: "integrations",
  },
  {
    title: "Strategy and Advising",
    description: "We provide expert guidance to help you design and execute a modern data strategy. From aligning data initiatives with business goals to building scalable architectures, we deliver clear, actionable advising that ensures your organization gets the most value from its data investments.",
    anchor: "strategy-and-advising",
  },
  {
    title: "AI Solutions",
    description: "We help you leverage unified data to build and deploy AI models that deliver real business outcomes. From predictive analytics to intelligent applications, our solutions turn your data into automated insights, enabling faster decisions, smarter processes, and scalable innovation.",
    anchor: "ai-solutions",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Overview Section */}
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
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
              <a
                href={`#${service.anchor}`}
                className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors"
              >
                Learn More →
              </a>
            </motion.div>
          ))}
        </div>

        {/* Detailed Services Section */}
        <div className="bg-gray-50 rounded-2xl p-12 md:p-16">
          <div className="space-y-12">
            {detailedServices.map((service, index) => (
              <motion.div
                key={service.title}
                id={service.anchor}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-2xl md:text-3xl font-bold text-[#031A37] mb-4">
                  {service.title}
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
