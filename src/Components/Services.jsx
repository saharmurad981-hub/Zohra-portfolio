
import { motion } from "motion/react";
import {
  Palette,
  Megaphone,
  ShoppingBag,
  Code2,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Palette,
    title: "Graphic Design",
    description:
      "Creative visual design, photo editing, promotional graphics and professional layouts.",
  },
  {
    number: "02",
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Digital and social media marketing, campaign management and performance analysis.",
  },
  {
    number: "03",
    icon: ShoppingBag,
    title: "E-Commerce Management",
    description:
      "Online store operations, product descriptions and content management.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Web Development",
    description:
      "Basic website structure and page design using HTML, CSS and JavaScript.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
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
            02 / What I Do
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Creative & Digital
            <span className="block text-[oklch(88.5%_0.062_18.334)]">
              Expertise.
            </span>
          </h2>

          <p className="mt-5 text-[#77716d] max-w-xl text-sm md:text-base leading-7">
            A combination of creativity, communication
            and digital skills.
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="group relative min-h-[310px] bg-white rounded-[22px] p-7 border border-black/5 shadow-[0_10px_35px_rgba(0,0,0,0.035)] hover:border-[oklch(88.5%_0.062_18.334)] transition-colors duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#a19a94] font-bold tracking-widest">
                    {service.number}
                  </span>

                  <div className="w-12 h-12 rounded-2xl bg-[oklch(88.5%_0.062_18.334)]/35 flex items-center justify-center group-hover:bg-[oklch(88.5%_0.062_18.334)] transition-colors">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                <h3 className="mt-9 text-xl font-bold leading-snug">
                  {service.title}
                </h3>

                <p className="mt-3 text-[#827b75] text-sm leading-7">
                  {service.description}
                </p>

              
              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
