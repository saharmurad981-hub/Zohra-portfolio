
import log1 from "../assets/images/logo.png";
import { motion } from "motion/react";
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Heart,
  ArrowUpRight,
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

const accent = "oklch(88.5% 0.062 18.334)";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#171514] text-white px-6 md:px-12 lg:px-20 pt-20 pb-8">

      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#f2d8d4]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#f2d8d4]/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 pb-16 border-b border-white/10">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.a
              href="#home"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Zohra - Home"
              className="inline-flex items-center justify-center w-[105px] h-[105px] rounded-2xl bg-[#f7eeeb] border border-white/20 shadow-[0_10px_35px_rgba(0,0,0,0.2)]"
            >
              <img
                src={log1}
                alt="Zohra Logo"
                className="w-[88px] h-[88px] object-contain"
              />
            </motion.a>

            <p className="mt-7 max-w-[280px] text-[#c9c1bd]/65 text-sm leading-7">
              Creative design meets digital thinking.
              Building meaningful visual experiences
              through creativity and technology.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#eac7c1]" />
              <span className="text-[10px] tracking-[2px] text-[#eac7c1]/70">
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
            <h3 className="text-sm font-bold mb-7 tracking-wide">
              Explore
            </h3>

            <div className="flex flex-col gap-4">
              {exploreLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex items-center gap-2 w-fit text-[#c9c1bd]/60 text-xs hover:text-[#f0d3ce] transition-all duration-300"
                >
                  <span className="w-0 h-px bg-[#eac7c1] group-hover:w-3 transition-all duration-300" />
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
            <h3 className="text-sm font-bold mb-7 tracking-wide">
              Expertise
            </h3>

            <div className="flex flex-col gap-4">
              {expertiseLinks.map((item) => (
                <a
                  key={item}
                  href="#services"
                  className="group flex items-center gap-2 w-fit text-[#c9c1bd]/60 text-xs hover:text-[#f0d3ce] transition-all duration-300"
                >
                  <span className="w-0 h-px bg-[#eac7c1] group-hover:w-3 transition-all duration-300" />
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
            <h3 className="text-sm font-bold mb-7 tracking-wide">
              Contact
            </h3>

            <div className="flex flex-col gap-6">

              <a
                href="mailto:zuhra.ahmadzai1@gmail.com"
                className="group flex items-start gap-3 text-[#c9c1bd]/60 hover:text-[#f0d3ce] transition-colors"
              >
                <Mail size={17} className="shrink-0 text-[#eac7c1] mt-0.5" />
                <span className="text-xs break-all leading-5">
                  zuhra.ahmadzai1@gmail.com
                </span>
              </a>

              <a
                href="tel:+93749295655"
                className="group flex items-center gap-3 text-[#c9c1bd]/60 hover:text-[#f0d3ce] transition-colors"
              >
                <Phone size={17} className="shrink-0 text-[#eac7c1]" />
                <span className="text-xs">
                  +93 749 295 655
                </span>
              </a>

              <div className="flex items-center gap-3 text-[#c9c1bd]/60">
                <MapPin size={17} className="shrink-0 text-[#eac7c1]" />
                <span className="text-xs">
                  Kabul, Afghanistan
                </span>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Bottom Footer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-[#c9c1bd]/40 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Zohra Ahmadzai. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-[#c9c1bd]/50">
            Designed with
            <Heart
              size={14}
              fill="currentColor"
              className="text-[#eac7c1]"
            />
            and creativity.
          </div>

          <motion.a
            href="#home"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 text-xs font-semibold text-[#f0d3ce]"
          >
            Back to Top

            <span className="w-10 h-10 rounded-full border border-[#eac7c1]/40 flex items-center justify-center group-hover:bg-[#eac7c1] group-hover:text-[#171514] transition-all duration-300">
              <ArrowUp size={16} />
            </span>
          </motion.a>

        </div>

      </div>
    </footer>
  );
}
