
import { motion } from "motion/react";
import { GraduationCap, Sparkles, ArrowUpRight } from "lucide-react";

const education = [
  {
    title: "High School Diploma",
    institution: "Graduated from 12th Grade",
    year: "2019",
  },
  {
    title: "Computer Science",
    institution: "University of the People",
    year: "2025 – Present",
  },
  {
    title: "BBA, Business Administration",
    institution: "SSODL International University",
    year: "2025 – Present",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#fbf8f4] text-[#171514] px-6 md:px-12 lg:px-20 py-24 md:py-32"
    >
      <div className="max-w-[1440px] mx-auto">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(88.5%_0.062_18.334)]/30 text-xs font-semibold">
            <Sparkles size={14} />
            01 / About Me
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Creativity with a
            <span className="text-[oklch(88.5%_0.062_18.334)]"> Purpose.</span>
          </h2>
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-7">

          {/* INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative bg-white rounded-[28px] p-8 md:p-12 border border-black/5 shadow-[0_12px_45px_rgba(0,0,0,0.035)]"
          >
            <div className="w-14 h-14 rounded-2xl bg-[oklch(88.5%_0.062_18.334)]/30 flex items-center justify-center text-[#171514]">
              <Sparkles size={27} />
            </div>

            <h3 className="mt-8 text-2xl md:text-3xl font-bold leading-snug max-w-lg">
              Turning creative thinking into meaningful work.
            </h3>

            <p className="mt-6 text-[#77716d] text-sm md:text-base leading-8">
              Creative and detail-oriented Graphic Designer
              focused on clean, professional and organized
              visual design. Skilled in Adobe Photoshop for
              creating and editing visual content, social
              media graphics and promotional materials.
            </p>

            <p className="mt-4 text-[#77716d] text-sm md:text-base leading-8">
              Also experienced in digital marketing,
              online store management and content creation.
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm font-semibold">
              <span className="w-10 h-[2px] bg-[oklch(88.5%_0.062_18.334)]" />
              Creativity · Strategy · Technology
            </div>
          </motion.div>

          {/* EDUCATION */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-[#171514] text-white rounded-[28px] p-8 md:p-10 shadow-xl"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[oklch(88.5%_0.062_18.334)] flex items-center justify-center text-[#171514]">
                <GraduationCap size={28} />
              </div>

              <span className="text-[oklch(88.5%_0.062_18.334)] text-xs tracking-widest font-semibold">
                EDUCATION
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-7">
              Academic Journey
            </h3>

            <div className="space-y-0">
              {education.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative pl-7 pb-8 border-l border-white/15 last:pb-0"
                >
                  <span className="absolute -left-[6px] top-1 w-3 h-3 rounded-full bg-[oklch(88.5%_0.062_18.334)]" />

                  <span className="text-[oklch(88.5%_0.062_18.334)] text-xs font-semibold">
                    {item.year}
                  </span>

                  <h4 className="mt-2 text-base font-bold">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-white/55 text-sm">
                    {item.institution}
                  </p>
                </motion.div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 text-sm text-[oklch(88.5%_0.062_18.334)] hover:gap-4 transition-all"
            >
              Get in Touch <ArrowUpRight size={17} />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
