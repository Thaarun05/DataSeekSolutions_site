import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Database, Zap, Compass, Brain } from "lucide-react";

const detailedServices = [
  {
    title: "Data Management",
    description: "We specialize in Master Data Management (MDM) to ensure your business operates with a single, trusted view of its business critical data. Using Reltio MDM, we unify and cleanse fragmented information across systems, eliminating duplicates and inconsistencies. This gives your teams access to accurate, real-time, and governed data that drives better decisions, improves compliance, and supports seamless integrations across the enterprise.",
    icon: Database,
    anchor: "data-management",
  },
  {
    title: "Integrations",
    description: "We connect applications and systems so your data moves seamlessly across the enterprise. Using platforms like Workato and Informatica, we design integrations that eliminate silos, automate workflows, and ensure consistent, real-time data flow. The result is a connected ecosystem where your tools, teams, and processes work together without friction.",
    icon: Zap,
    anchor: "integrations",
  },
  {
    title: "Strategy and Advising",
    description: "We provide expert guidance to help you design and execute a modern data strategy. From aligning data initiatives with business goals to building scalable architectures, we deliver clear, actionable advising that ensures your organization gets the most value from its data investments.",
    icon: Compass,
    anchor: "strategy-and-advising",
  },
  {
    title: "AI Solutions",
    description: "We help you leverage unified data to build and deploy AI models that deliver real business outcomes. From predictive analytics to intelligent applications, our solutions turn your data into automated insights, enabling faster decisions, smarter processes, and scalable innovation.",
    icon: Brain,
    anchor: "ai-solutions",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Header */}
      <div className="bg-[#031A37] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <a className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity mb-8">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </a>
          </Link>
          <h1 className="text-4xl md:text-5xl font-display font-bold">Our Services</h1>
          <p className="mt-4 text-xl text-gray-300">Discover our comprehensive information management solutions</p>
        </div>
      </div>

      {/* Services Content */}
      <main className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {detailedServices.map((service, index) => (
              <motion.div
                key={service.title}
                id={service.anchor}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-gray-200 pb-16 last:border-0 scroll-mt-20"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#031A37] to-[#052448] flex items-center justify-center text-white flex-shrink-0">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#031A37] mb-6">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 bg-gradient-to-r from-[#031A37] to-[#052448] rounded-2xl p-12 text-white text-center"
          >
            <h3 className="text-3xl font-bold mb-4">Ready to unlock your data potential?</h3>
            <p className="text-xl text-gray-200 mb-8">Get in touch with us to discuss how we can help your business grow.</p>
            <Link href="/#contact">
              <a className="inline-block bg-white text-[#031A37] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                Contact Us
              </a>
            </Link>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#021024] text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-2xl font-display font-bold text-white">DataSeek Solutions</span>
            <p className="mt-2 text-sm">© {new Date().getFullYear()} DataSeek Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
