
import { motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";

const exploreLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
];

const expertiseLinks = [
  "Graphic Design",
  "Digital Marketing",
  "E-Commerce",
  "Web Development",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#171514] text-white px-6 md:px-12 lg:px-20 pt-20 pb-8">

      {/* DECORATIVE BACKGROUND */}
      <div className="absolute -top-32 -right-32 w-72 h-72 rounded-full bg-[oklch(88.5%_0.062_18.334)]/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">

        {/* FOOTER MAIN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 pb-16 border-b border-white/10">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="#home"
              className="inline-flex items-center text-3xl font-extrabold tracking-tighter"
            >
              ZA
              <span className="text-[oklch(88.5%_0.062_18.334)]">
                .
              </span>
            </a>

            <p className="mt-6 max-w-[280px] text-white/50 text-sm leading-7">
              Creative design meets digital thinking.
              Building meaningful visual experiences
              through creativity and technology.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[oklch(88.5%_0.062_18.334)]" />

              <span className="text-[10px] tracking-[2px] text-white/50">
                CREATIVITY WITH PURPOSE
              </span>
            </div>
          </motion.div>

          {/* EXPLORE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-sm font-bold mb-7">
              Explore
            </h3>

            <div className="flex flex-col gap-4">
              {exploreLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-white/50 text-xs hover:text-[oklch(88.5%_0.062_18.334)] hover:translate-x-1 transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* EXPERTISE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm font-bold mb-7">
              Expertise
            </h3>

            <div className="flex flex-col gap-4">
              {expertiseLinks.map((item) => (
                <a
                  key={item}
                  href="#services"
                  className="w-fit text-white/50 text-xs hover:text-[oklch(88.5%_0.062_18.334)] hover:translate-x-1 transition-all duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-sm font-bold mb-7">
              Contact
            </h3>

            <div className="flex flex-col gap-5">

              <a
                href="mailto:zuhra.ahmadzai1@gmail.com"
                className="flex items-start gap-3 text-white/50 hover:text-[oklch(88.5%_0.062_18.334)] transition-colors"
              >
                <Mail size={16} className="shrink-0 text-[oklch(88.5%_0.062_18.334)]" />

                <span className="text-xs break-all">
                  zuh ra.ahmadzai1@gmail.com
                </span>
              </a>

              <a
                href="tel:+93749295655"
                className="flex items-center gap-3 text-white/50 hover:text-[oklch(88.5%_0.062_18.334)] transition-colors"
              >
                <Phone size={16} className="shrink-0 text-[oklch(88.5%_0.062_18.334)]" />

                <span className="text-xs">
                  +93 749 295 655
                </span>
              </a>

              <div className="flex items-center gap-3 text-white/50">
                <MapPin size={16} className="shrink-0 text-[oklch(88.5%_0.062_18.334)]" />

                <span className="text-xs">
                  Kabul, Afghanistan
                </span>
              </div>

            </div>
          </motion.div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-white/40 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Zohra Ahmadzai. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-white/40">
            Designed with
            <Heart
              size={14}
              fill="currentColor"
              className="text-[oklch(88.5%_0.062_18.334)]"
            />
            and creativity.
          </div>

          <motion.a
            href="#home"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 text-xs font-semibold text-[oklch(88.5%_0.062_18.334)]"
          >
            Back to Top

            <span className="w-9 h-9 rounded-full border border-[oklch(88.5%_0.062_18.334)]/40 flex items-center justify-center hover:bg-[oklch(88.5%_0.062_18.334)] hover:text-[#171514] transition-colors">
              <ArrowUp size={16} />
            </span>
          </motion.a>

        </div>

      </div>
    </footer>
  );
}
