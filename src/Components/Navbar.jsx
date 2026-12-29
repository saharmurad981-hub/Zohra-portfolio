
import log1 from "../assets/images/logo.png";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 z-50 w-full bg-[#fbf8f4]/95 backdrop-blur-xl border-b border-black/5"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 h-[84px] md:h-[92px] flex items-center justify-between">

        {/* LOGO */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center shrink-0"
          aria-label="Zohra - Home"
        >
          <img
            src={log1}
            alt="Zohra Logo"
            className="w-[78px] h-[78px] md:w-[76px] md:h-[76px] object-contain"
          />
        </motion.a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {links.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              className="relative text-sm font-medium text-[#292522] hover:text-[oklch(88.5%_0.062_18.334)] transition-colors duration-300 group"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 w-0 h-[3px] bg-[oklch(88.5%_0.062_18.334)] group-hover:w-full transition-all duration-300 rounded-full" />
            </motion.a>
          ))}
        </nav>

        {/* CONTACT BUTTON */}
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="hidden lg:flex items-center gap-3 bg-[#171514] text-white px-7 py-3.5 rounded-full text-[13px] font-semibold hover:bg-[oklch(88.5%_0.062_18.334)] hover:text-[#171514] transition-colors duration-300"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </motion.a>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full border border-black/10 text-[#171514] hover:bg-[oklch(88.5%_0.062_18.334)] transition-colors duration-300"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-[#fbf8f4] border-t border-black/5"
          >
            <div className="px-6 py-5 flex flex-col">

              {links.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => setOpen(false)}
                  className="py-3.5 border-b border-black/5 text-sm font-medium text-[#292522] hover:text-[oklch(88.5%_0.062_18.334)] transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-5 flex items-center justify-center gap-2 bg-[#171514] text-white py-4 rounded-full text-sm font-semibold hover:bg-[oklch(88.5%_0.062_18.334)] hover:text-[#171514] transition-colors"
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </a>

            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </motion.header>
  );
}
