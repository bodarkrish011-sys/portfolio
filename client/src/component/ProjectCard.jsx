import { FaGithub } from "react-icons/fa";

function ProjectCard({
  title,
  description,
  techStack = [],
  image,
  githubLink,
}) {
  return (
    <article
      className="
        flex h-full w-full min-w-0 flex-col overflow-hidden
        rounded-xl border border-gray-800 bg-gray-900
        transition-all duration-300 ease-in-out
        hover:border-gray-600 hover:shadow-xl hover:shadow-gray-700/40
        sm:hover:scale-[1.02]
      "
    >
      <img
        src={image}
        alt={`${title} project preview`}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="bebas-neue-regular text-[10px] uppercase tracking-widest text-gray-400 sm:text-xs">
          Project
        </span>

        <h3 className="roboto-slab-text mt-1 mb-2 text-lg font-semibold text-emerald-100 sm:text-xl">
          {title}
        </h3>

        <p className="playfair-display-text mb-4 text-xs leading-relaxed text-gray-400 sm:text-sm">
          {description}
        </p>

        {techStack.length > 0 && (
          <ul className="bebas-neue-regular mb-4 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="
                  rounded-full border border-gray-700 bg-gray-800
                  px-2 py-1 text-[10px] font-medium text-gray-300 sm:text-xs hover:scale-105 hover:bg-gray-900/90
                  hover:text-gray-200"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${title} source code on GitHub`}
          className="
            mt-auto inline-flex w-fit items-center gap-2
            py-2 text-xs font-medium text-gray-200
            transition-colors duration-200 hover:text-violet-300
            sm:text-sm
          "
        >
          <FaGithub aria-hidden="true" size={16} />
          View Code
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
