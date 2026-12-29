
import zohra from "../assets/images/zohra.jpg";
import { motion } from "motion/react";

import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Star,
  Palette,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#fbf8f4] text-[#171514] pt-28 pb-12 px-6 md:px-12 lg:px-20"
    >
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-[oklch(88.5%_0.062_18.334)]/20 blur-[100px] pointer-events-none" />

      <div className="absolute top-40 right-0 w-80 h-80 rounded-full bg-[oklch(88.5%_0.062_18.334)]/25 blur-[100px] pointer-events-none" />

      <div className="relative max-w-[1320px] mx-auto">

        {/* MAIN HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-9 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative z-10 order-1 lg:order-1"
          >

            {/* EYEBROW */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-10 h-[1px] bg-[oklch(88.5%_0.062_18.334)]" />

              <span className="text-[11px] tracking-[3px] font-semibold text-[#171514]">
                CREATIVE GRAPHIC DESIGNER
              </span>
            </div>

            {/* HEADING */}
            <h1 className="text-[clamp(45px,7vw,96px)] leading-[1.02] font-bold tracking-[-3px]">
              Designing
              <br />

              <span className="font-serif italic font-normal text-[oklch(88.5%_0.062_18.334)]">
                Beautiful
              </span>

              <br />

              Ideas
              <span className="text-[oklch(88.5%_0.062_18.334)]">
                .
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 max-w-[470px] text-[#77716d] text-sm md:text-base leading-[2]">
              I'm Zohra Ahmadzai, a creative Graphic Designer
              and Digital Marketing professional passionate
              about visual storytelling, meaningful design
              and creative digital experiences.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap items-center gap-5 mt-9">

              <motion.a
                href="#projects"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="group flex items-center gap-5 bg-[#171514] text-white px-7 py-4 rounded-full text-xs font-semibold transition-colors duration-300 hover:bg-[oklch(88.5%_0.062_18.334)] hover:text-[#171514]"
              >
                Explore My Work

                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </motion.a>

              <motion.a
                href="#about"
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-xs font-semibold text-[#292522]"
              >
                <span className="w-10 h-10 rounded-full border border-[#cfc5bd] flex items-center justify-center">
                  <ArrowRight size={15} />
                </span>

                Discover More
              </motion.a>

            </div>

          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.2,
            }}
            className="relative order-2 lg:order-2 flex justify-center lg:justify-end py-5 lg:pr-2"
          >

            {/* BACKGROUND SHAPE */}
            <div className="absolute top-5 right-0 w-[92%] h-[92%] rounded-t-full bg-[oklch(88.5%_0.062_18.334)]/40" />

            {/* DECORATIVE BORDER */}
            <div className="absolute top-0 right-2 w-[92%] h-[92%] rounded-t-full border border-[oklch(88.5%_0.062_18.334)]/50" />

            {/* PORTRAIT */}
            <div className="relative z-10 w-[90%] max-w-[470px] h-[460px] sm:h-[520px] lg:h-[570px] overflow-hidden rounded-t-[48%] rounded-b-xl shadow-[0_20px_50px_rgba(23,21,20,0.09)]">
              <img
                src={zohra}
                alt="Portrait of Zohra Ahmadzai"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* FLOATING TOP LABEL */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute z-20 top-[18%] left-0 sm:left-0 lg:-left-4 bg-white/95 backdrop-blur-md px-5 py-4 rounded-xl shadow-lg border border-black/5"
            >
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-[#171514]" />

                <span className="text-[11px] font-semibold">
                  Creative Mind
                </span>
              </div>
            </motion.div>

            {/* FLOATING BOTTOM CARD */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.7 }}
              whileHover={{ y: -5 }}
              className="absolute z-20 bottom-10 -left-1 sm:-left-5 lg:-left-8 bg-white/95 backdrop-blur-md px-6 py-5 rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.09)]"
            >
              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-xl bg-[oklch(88.5%_0.062_18.334)]/40 flex items-center justify-center">
                  <Palette size={22} className="text-[#171514]" />
                </div>

                <div>
                  <span className="block text-[9px] text-[#77716d] tracking-wider">
                    DESIGN PHILOSOPHY
                  </span>

                  <strong className="text-sm">
                    Creativity with Purpose
                  </strong>
                </div>

              </div>
            </motion.div>

            {/* DECORATIVE STAR */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-5 right-0 z-20 text-[oklch(88.5%_0.062_18.334)]"
            >
              <Star size={36} fill="currentColor" />
            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
