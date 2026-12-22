import projectsData from "../data/ProjectData.js";
import ProjectCard from "../component/ProjectCard.jsx";

// Tilts the card toward the pointer and moves the spotlight with it
function handleMove(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  card.style.setProperty("--x", `${x}px`);
  card.style.setProperty("--y", `${y}px`);
  card.style.transform = `perspective(900px) rotateX(${(0.5 - y / box.height) * 8}deg) rotateY(${(x / box.width - 0.5) * 8}deg)`;
}

function handleLeave(event) {
  event.currentTarget.style.transform = "";
}

function Project() {
  const blob = "pointer-events-none absolute rounded-full blur-3xl animate-pulse motion-reduce:animate-none";

  return (
    <section className="w-full min-h-screen flex flex-col items-center bg-neutral-950 text-white px-4 sm:px-6 lg:px-8 py-16 sm:py-20 overflow-hidden relative">
      <div className={`${blob} top-10 left-10 w-40 h-40 sm:w-72 sm:h-72 bg-rose-500/20`} />
      <div className={`${blob} top-1/3 right-10 w-36 h-36 sm:w-64 sm:h-64 bg-violet-500/20`} style={{ animationDelay: "0.5s" }} />
      <div className={`${blob} bottom-20 left-1/4 w-44 h-44 sm:w-80 sm:h-80 bg-sky-500/20`} style={{ animationDelay: "1s" }} />
      <div className={`${blob} bottom-10 right-1/4 w-40 h-40 sm:w-72 sm:h-72 bg-emerald-500/20`} style={{ animationDelay: "0.7s" }} />

      <div className="w-full max-w-6xl mx-auto relative z-10">
        <div className="group mb-12 text-center opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
          <h2 className="bungee-regular text-3xl sm:text-4xl md:text-5xl text-gray-300 pb-3 tracking-wide transition-colors duration-300 group-hover:text-white">
            My Projects
          </h2>
          <span className="mx-auto block h-0.5 w-48 origin-center scale-x-50 bg-gradient-to-r from-transparent via-sky-200 to-transparent transition-transform duration-500 group-hover:scale-x-150" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className="opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
              style={{ animationDelay: `${0.15 + index * 0.12}s` }}
            >
              <div
                onPointerMove={handleMove}
                onPointerLeave={handleLeave}
                className="group relative h-full overflow-hidden rounded-2xl bg-slate-700 p-[2px] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[0_20px_50px_-12px_rgba(186,230,253,0.25)]"
              >
                {/* Soft light that travels around the border */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                  <div className="h-full w-full animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#bae6fd_60deg,#f0f9ff_110deg,transparent_140deg)] motion-reduce:animate-none" />
                </div>

                <div className="relative h-full overflow-hidden rounded-[14px] bg-neutral-950 [&>*:first-child]:h-full [&_img]:grayscale-[60%] [&_img]:transition-all [&_img]:duration-700 group-hover:[&_img]:grayscale-0 group-hover:[&_img]:scale-110 group-hover:[&_img]:rotate-1">
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    techStack={project.techStack}
                    image={project.image}
                    githubLink={project.githubLink}
                  />
                  {/* Soft spotlight that follows the pointer */}
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_circle_at_var(--x,50%)_var(--y,50%),rgba(224,242,254,0.12),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;