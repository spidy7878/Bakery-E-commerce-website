"use client";

import { motion } from "framer-motion";
import Button from "./ui/Button";

export default function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Get 20% Off Your First Order!
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-xl">
              Subscribe to our newsletter and receive exclusive offers, new
              arrival updates, and a special discount on your first purchase.
            </p>
          </motion.div>

          {/* Newsletter Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-md"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/20 backdrop-blur-sm text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              />
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-amber-600 hover:bg-amber-50 whitespace-nowrap"
              >
                Subscribe
              </Button>
            </div>
            <p className="text-white/70 text-sm mt-3 text-center sm:text-left">
              No spam, unsubscribe anytime.
            </p>
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center lg:justify-start gap-6 mt-12 pt-8 border-t border-white/20"
        >
          {[
            { icon: "🚚", text: "Free Delivery Over $50" },
            { icon: "🥧", text: "Fresh Daily" },
            { icon: "💝", text: "Made with Love" },
            { icon: "⭐", text: "5-Star Rated" },
          ].map((badge, index) => (
            <div key={index} className="flex items-center gap-2 text-white/90">
              <span className="text-2xl">{badge.icon}</span>
              <span className="font-medium">{badge.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
