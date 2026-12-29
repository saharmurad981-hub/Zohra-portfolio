
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

// ======================================
// LOAD IMAGES FROM YOUR ASSETS FOLDER
// ======================================

const imageFiles = import.meta.glob(
  "../assets/images/*.{jpeg,jpg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Collect and naturally sort images by filename
const getImages = (prefix) => {
  return Object.entries(imageFiles)
    .filter(([path]) => {
      const filename = path.split("/").pop().toLowerCase();

      return filename.startsWith(prefix.toLowerCase());
    })
    .sort(([a], [b]) =>
      a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    )
    .map(([, imageUrl]) => imageUrl);
};

// ======================================
// GRAPHIC DESIGN PROJECTS
// ======================================

const projects = [
 
{
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster2"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster3"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster4"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster5"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster6"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster7"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster8"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster9"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster10"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster11"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster12"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster13"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster14"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster15"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster16"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster17"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster18"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster19"),
  },
  {
    title: "Poster Design",
    category: "Graphic Design",
    description:
      "Creative and eye-catching posters designed for promotions, events, and visual communication.",
    images: getImages("poster20"),
  },
  {
    title: "Figma Design",
    category: "UI / UX Design",
    description:
      "Modern digital interfaces, creative layouts, and thoughtful user experiences.",
    images: getImages("figma1"),
  },
{
    title: "Figma Design",
    category: "UI / UX Design",
    description:
      "Modern digital interfaces, creative layouts, and thoughtful user experiences.",
    images: getImages("figma2"),
  },
  {
    title: "Figma Design",
    category: "UI / UX Design",
    description:
      "Modern digital interfaces, creative layouts, and thoughtful user experiences.",
    images: getImages("figma3"),
  },
  {
    title: "Figma Design",
    category: "UI / UX Design",
    description:
      "Modern digital interfaces, creative layouts, and thoughtful user experiences.",
    images: getImages("figma4"),
  },
  {
    title: "Logo Design",
    category: "Brand Identity",
    description:
      "Distinctive logos and visual identities that give brands a memorable personality.",
    images: getImages("logo1"),
  },
  {
    title: "Logo Design",
    category: "Brand Identity",
    description:
      "Distinctive logos and visual identities that give brands a memorable personality.",
    images: getImages("logo2"),
  },
  {
    title: "Logo Design",
    category: "Brand Identity",
    description:
      "Distinctive logos and visual identities that give brands a memorable personality.",
    images: getImages("logo3"),
  },
  {
    title: "Logo Design",
    category: "Brand Identity",
    description:
      "Distinctive logos and visual identities that give brands a memorable personality.",
    images: getImages("logo4"),
  },
  {
    title: "Logo Design",
    category: "Brand Identity",
    description:
      "Distinctive logos and visual identities that give brands a memorable personality.",
    images: getImages("logo5"),
  },
  {
    title: "Logo Design",
    category: "Brand Identity",
    description:
      "Distinctive logos and visual identities that give brands a memorable personality.",
    images: getImages("logo6"),
  },
    {
    title: "Logo Design",
    category: "Brand Identity",
    description:
      "Distinctive logos and visual identities that give brands a memorable personality.",
    images: getImages("logo7"),
  },
  

  {
    title: "Packaging Design",
    category: "Packaging & Branding",
    description:
      "Creative packaging concepts combining attractive visuals and strong brand identity.",
    images: getImages("package1"),
  },
{
    title: "Packaging Design",
    category: "Packaging & Branding",
    description:
      "Creative packaging concepts combining attractive visuals and strong brand identity.",
    images: getImages("package2"),
  },
{
    title: "Packaging Design",
    category: "Packaging & Branding",
    description:
      "Creative packaging concepts combining attractive visuals and strong brand identity.",
    images: getImages("package3"),
  },
  {
    title: "Packaging Design",
    category: "Packaging & Branding",
    description:
      "Creative packaging concepts combining attractive visuals and strong brand identity.",
    images: getImages("package4"),
  },
{
    title: "Packaging Design",
    category: "Packaging & Branding",
    description:
      "Creative packaging concepts combining attractive visuals and strong brand identity.",
    images: getImages("package5"),
  },
{
    title: "Packaging Design",
    category: "Packaging & Branding",
    description:
      "Creative packaging concepts combining attractive visuals and strong brand identity.",
    images: getImages("package6"),
  },


  {
    title: "Book Cover Design",
    category: "Print Design",
    description:
      "Beautiful book cover concepts with thoughtful typography and visual storytelling.",
    images: getImages("bookcover"),
  },
   {
    title: "Book Cover Design",
    category: "Print Design",
    description:
      "Beautiful book cover concepts with thoughtful typography and visual storytelling.",
    images: getImages("bookcover1"),
  },
 {
    title: "Book Cover Design",
    category: "Print Design",
    description:
      "Beautiful book cover concepts with thoughtful typography and visual storytelling.",
    images: getImages("bookcover2"),
  },
   {
    title: "Book Cover Design",
    category: "Print Design",
    description:
      "Beautiful book cover concepts with thoughtful typography and visual storytelling.",
    images: getImages("bookcover3"),
  },
   {
    title: "Book Cover Design",
    category: "Print Design",
    description:
      "Beautiful book cover concepts with thoughtful typography and visual storytelling.",
    images: getImages("bookcover4"),
  },
  {
    title: "Billboard Design",
    category: "Advertising Design",
    description:
      "Bold advertising designs created to communicate messages and capture attention.",
    images: getImages("bilboard1"),
  },
 {
    title: "Billboard Design",
    category: "Advertising Design",
    description:
      "Bold advertising designs created to communicate messages and capture attention.",
    images: getImages("billboard2"),
  },
   {
    title: "Billboard Design",
    category: "Advertising Design",
    description:
      "Bold advertising designs created to communicate messages and capture attention.",
    images: getImages("bilboard3"),
  },
   {
    title: "Billboard Design",
    category: "Advertising Design",
    description:
      "Bold advertising designs created to communicate messages and capture attention.",
    images: getImages("bilboard4"),
  },
 {
    title: "Billboard Design",
    category: "Advertising Design",
    description:
      "Bold advertising designs created to communicate messages and capture attention.",
    images: getImages("bilboard5"),
  },

 {
    title: "Billboard Design",
    category: "Advertising Design",
    description:
      "Bold advertising designs created to communicate messages and capture attention.",
    images: getImages("bilboard6"),
  },
 {
    title: "Billboard Design",
    category: "Advertising Design",
    description:
      "Bold advertising designs created to communicate messages and capture attention.",
    images: getImages("bilboard7"),
  },


  {
    title: "Magazine Design",
    category: "Editorial Design",
    description:
      "Elegant editorial layouts with creative typography and balanced compositions.",
    images: getImages("Magzine1"),
  },
];

// ======================================
// PROJECTS COMPONENT
// ======================================

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Next project
  const nextProject = () => {
    setActiveIndex((current) =>
      (current + 1) % projects.length
    );
  };

  // Previous project
  const prevProject = () => {
    setActiveIndex((current) =>
      (current - 1 + projects.length) % projects.length
    );
  };

  // Automatically change project every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % projects.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Get previous, active and next projects
  const getProject = (offset) => {
    return projects[
      (activeIndex + offset + projects.length) % projects.length
    ];
  };

  const visibleProjects = [
    {
      project: getProject(-1),
      position: "left",
    },
    {
      project: getProject(0),
      position: "center",
    },
    {
      project: getProject(1),
      position: "right",
    },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#171514] text-white px-6 md:px-12 lg:px-20 py-24 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <span className="inline-flex px-4 py-2 rounded-full bg-[oklch(88.5%_0.062_18.334)]/20 text-[oklch(88.5%_0.062_18.334)] text-xs font-semibold">
              03 / Graphic Design
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Selected{" "}
              <span className="text-[oklch(88.5%_0.062_18.334)]">
                Work.
              </span>
            </h2>

            <p className="mt-4 text-white/55 text-sm md:text-base max-w-xl">
              A collection of creative graphic design projects,
              visual concepts, and unique design experiences.
            </p>
          </div>

          {/* SLIDER BUTTONS */}
          <div className="flex gap-3">
            <button
              onClick={prevProject}
              aria-label="Previous project"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-[oklch(88.5%_0.062_18.334)] hover:text-[#171514] hover:border-transparent transition-all duration-300"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              onClick={nextProject}
              aria-label="Next project"
              className="w-11 h-11 rounded-full bg-[oklch(88.5%_0.062_18.334)] text-[#171514] flex items-center justify-center hover:bg-white transition-all duration-300"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* =================================
            PROJECT SLIDER
        ================================= */}

        <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.3fr_0.85fr] items-center gap-5 lg:gap-8">

          {visibleProjects.map(({ project, position }) => {
            const isCenter = position === "center";

            const projectImage = project.images[0];

            return (
              <motion.article
                key={`${position}-${project.title}`}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: isCenter ? 1 : 0.65,
                  y: 0,
                  scale: isCenter ? 1 : 0.88,
                }}
                transition={{
                  duration: 0.55,
                  ease: "easeInOut",
                }}
                className={`group overflow-hidden rounded-[20px] bg-[#242220] border transition-all duration-300 ${
                  isCenter
                    ? "border-[oklch(88.5%_0.062_18.334)]/60 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                    : "border-white/10"
                } ${!isCenter ? "hidden md:block" : ""}`}
              >

                {/* PROJECT IMAGE */}
                <div
                  className={`relative overflow-hidden bg-[#302c29] ${
                    isCenter
                      ? "h-[300px] md:h-[340px] lg:h-[390px]"
                      : "h-[240px] lg:h-[290px]"
                  }`}
                >
                  {projectImage ? (
                    <img
                      src={projectImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/50 text-sm">
                      Image not found
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/10" />

                  {isCenter && (
                    <div className="absolute top-4 left-4 px-3 py-2 rounded-full bg-[#171514]/75 backdrop-blur-md text-[oklch(88.5%_0.062_18.334)] text-[10px] tracking-widest uppercase">
                      Featured Project
                    </div>
                  )}
                </div>

                {/* PROJECT INFORMATION */}
                <div
                  className={`flex items-center justify-between gap-3 ${
                    isCenter ? "p-6 md:p-7" : "p-4"
                  }`}
                >
                  <div className="min-w-0">

                    <span className="text-[oklch(88.5%_0.062_18.334)] text-[10px] tracking-[2px] font-semibold uppercase">
                      {project.category}
                    </span>

                    <h3
                      className={`mt-2 font-bold ${
                        isCenter
                          ? "text-xl md:text-2xl"
                          : "text-base"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`mt-2 text-white/50 leading-6 ${
                        isCenter ? "text-sm" : "text-xs"
                      }`}
                    >
                      {project.description}
                    </p>

                  </div>

                  {isCenter && (
                    <motion.div
                      whileHover={{ rotate: 45 }}
                      className="w-10 h-10 shrink-0 rounded-full bg-[oklch(88.5%_0.062_18.334)] text-[#171514] flex items-center justify-center"
                    >
                      <ArrowUpRight size={19} />
                    </motion.div>
                  )}
                </div>

              </motion.article>
            );
          })}

        </div>

        {/* SLIDER INDICATORS */}
        <div className="flex justify-center items-center gap-2 mt-10">
          {projects.map((project, index) => (
            <button
              key={project.title}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to ${project.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-9 bg-[oklch(88.5%_0.062_18.334)]"
                  : "w-2 bg-white/25 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* PROJECT COUNTER */}
        <p className="text-center text-white/35 text-xs mt-4">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>

      </div>
    </section>
  );
}
