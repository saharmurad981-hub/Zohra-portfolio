
import { motion } from "motion/react";

import {
  Image,
  Palette,
  ShoppingBag,
  Megaphone,
  Share2,
  Code2,
  Braces,
  Monitor,
  Languages,
  Figma,
  PenTool,
} from "lucide-react";

const skills = [
  {
    name: "Adobe Photoshop",
    icon: Image,
    level: "Professional skill",
  },
{
  name: "Adobe Illustrator",
  icon: PenTool,
  level: "Core strength",
},

 {
  name: "Figma",
  icon: Figma,
  level: "Core strength",
},
  {
    name: "Creative Visual Design",
    icon: Palette,
    level: "Core strength",
  },
  {
    name: "Digital Marketing",
    icon: Megaphone,
    level: "Core strength",
  },
  {
    name: "E-Commerce Management",
    icon: ShoppingBag,
    level: "Core strength",
  },
  {
    name: "Social Media Content",
    icon: Share2,
    level: "Core strength",
  },
  {
    name: "HTML",
    icon: Code2,
    level: "Basic knowledge",
  },
  {
    name: "CSS",
    icon: Monitor,
    level: "Basic knowledge",
  },
  {
    name: "JavaScript",
    icon: Braces,
    level: "Basic knowledge",
  },
];

const languages = [
  { name: "Dari", level: "Native" },
  { name: "Pashto", level: "Native" },
  { name: "English", level: "Upper-Intermediate" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#fbf8f4] text-[#171514] px-6 md:px-12 lg:px-20 py-24 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <span className="inline-flex px-4 py-2 rounded-full bg-[oklch(88.5%_0.062_18.334)]/30 text-xs font-semibold">
            05 / My Expertise
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Skills &{" "}
            <span className="text-[oklch(88.5%_0.062_18.334)]">
              Tools.
            </span>
          </h2>

          <p className="mt-5 text-[#77716d] text-sm md:text-base">
            Creative, marketing and technical capabilities.
          </p>
        </motion.div>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl p-5 border border-black/5 shadow-[0_8px_25px_rgba(0,0,0,0.025)] hover:border-[oklch(88.5%_0.062_18.334)] transition-colors duration-300 flex items-center gap-4"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[oklch(88.5%_0.062_18.334)]/30 flex items-center justify-center text-[#171514] group-hover:bg-[oklch(88.5%_0.062_18.334)] transition-colors duration-300">
                  <Icon size={24} strokeWidth={1.7} />
                </div>

                <div>
                  <h3 className="text-sm font-bold leading-snug">
                    {skill.name}
                  </h3>

                  <span className="block mt-1.5 text-[11px] text-[#99918a]">
                    {skill.level}
                  </span>
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* LANGUAGES */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-[#171514] rounded-[25px] p-7 md:p-10 text-white"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-[oklch(88.5%_0.062_18.334)] flex items-center justify-center text-[#171514]">
              <Languages size={22} />
            </div>

            <div>
              <h3 className="text-xl font-bold">Languages</h3>
              <p className="text-white/50 text-xs mt-1">
                Communication and language abilities
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {languages.map((language, index) => (
              <motion.div
                key={language.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="rounded-xl bg-white/[0.06] border border-white/10 p-5"
              >
                <h4 className="font-bold text-lg">
                  {language.name}
                </h4>

                <span className="inline-block mt-3 text-xs text-[oklch(88.5%_0.062_18.334)]">
                  {language.level}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
