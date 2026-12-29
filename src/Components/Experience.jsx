
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const experience = [
  {
    title: "Online Store Manager",
    duration: "1 Year",
    details: [
      "Managed the full operation of an online store.",
      "Managed digital marketing campaigns and social media content.",
      "Created product descriptions in English.",
      "Analyzed campaign performance to improve sales.",
    ],
  },
  {
    title: "Graphic Design Intern",
    duration: "3 Months",
    details: [
      "Completed a three-month internship in Graphic Design.",
      "Gained practical experience in designing and creating visual content.",
    ],
  },
  {
    title: "Finance Intern",
    duration: "Ongoing",
    details: [
      "Currently gaining practical experience in financial operations and finance-related tasks.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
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
            04 / Professional Journey
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Work{" "}
            <span className="text-[oklch(88.5%_0.062_18.334)]">
              Experience.
            </span>
          </h2>

          <p className="mt-5 text-[#77716d] text-sm md:text-base">
            My professional journey and practical experience.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="max-w-4xl">

          {experience.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative grid grid-cols-[55px_1fr] md:grid-cols-[75px_1fr] gap-5 md:gap-8 pb-12 last:pb-0"
            >

              {/* ICON AND LINE */}
              <div className="relative flex justify-center">
                <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-[oklch(88.5%_0.062_18.334)]/40 text-[#171514] flex items-center justify-center border border-[oklch(88.5%_0.062_18.334)]">
                  <BriefcaseBusiness size={23} />
                </div>

                {index !== experience.length - 1 && (
                  <div className="absolute top-16 bottom-0 w-px bg-[oklch(88.5%_0.062_18.334)]" />
                )}
              </div>

              {/* EXPERIENCE CONTENT */}
              <div className="bg-white rounded-[20px] p-6 md:p-8 border border-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.035)] hover:border-[oklch(88.5%_0.062_18.334)] transition-colors duration-300">

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex px-3 py-1.5 rounded-full bg-[oklch(88.5%_0.062_18.334)]/30 text-xs font-semibold">
                    {item.duration}
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-[oklch(88.5%_0.062_18.334)]"
                  />
                </div>

                <h3 className="mt-5 text-xl md:text-2xl font-bold">
                  {item.title}
                </h3>

                <ul className="mt-5 space-y-3">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-3 text-[#77716d] text-sm leading-7"
                    >
                      <span className="mt-3 w-1.5 h-1.5 shrink-0 rounded-full bg-[oklch(88.5%_0.062_18.334)]" />
                      {detail}
                    </li>
                  ))}
                </ul>

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
