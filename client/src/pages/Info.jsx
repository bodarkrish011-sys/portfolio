import React from "react";

const Info = () => {
  return (
    <section className="w-full min-h-screen bg-neutral-950 text-white px-6 py-16 sm:px-12 overflow-hidden relative">
      {/* Background decorative blobs - same as Home.jsx */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-rose-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Page Heading - fade/slide in */}
      <div
        className="relative z-10 text-center mb-12
        opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_forwards]"
      >
        <h1 className="bungee-regular text-3xl sm:text-5xl">
          About <span className="text-sky-400">Me</span>
        </h1>
        <p className="roboto-slab-text text-zinc-400 mt-3 text-sm sm:text-base">
          A little bit about who I am and what I do.
        </p>
        <p className="roboto-slab-text text-zinc-500 mt-2 text-xs sm:hidden">
          ← Swipe to explore →
        </p>
      </div>

      <div
        className="relative z-10 flex overflow-x-auto snap-x snap-mandatory gap-8 px-[10%] sm:px-[20%] pb-12
  scroll-smooth
  [&::-webkit-scrollbar]:h-1.5
  [&::-webkit-scrollbar-track]:bg-zinc-800
  [&::-webkit-scrollbar-thumb]:bg-zinc-600
  [&::-webkit-scrollbar-thumb]:rounded-full"
      >
        {/* Who I Am */}
        <div
          className="flex-shrink-0 w-[80%] sm:w-[320px] snap-center
          bg-zinc-900 border border-zinc-700 rounded-2xl p-6
          opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]
          transition delay-150 duration-300 ease-in-out hover:scale-105"
        >
          <h2 className="bebas-neue-regular text-xl text-amber-400 mb-2">
            Who I Am
          </h2>
          <p className="playfair-display-text text-zinc-300 text-sm sm:text-base">
            I'm a developer in the making who believes great software comes from
            curiosity, patience, and a little obsession with details. Give me a
            problem, and I'll turn it into something beautiful.
          </p>
        </div>

        {/* Skills */}
        <div
          className="flex-shrink-0 w-[80%] sm:w-[320px] snap-center
          bg-zinc-900 border border-zinc-700 rounded-2xl p-6
          opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_0.3s_forwards]
          transition delay-150 duration-300 ease-in-out hover:scale-105"
        >
          <h2 className="bebas-neue-regular text-xl text-emerald-400 mb-2">
            Skills
          </h2>
          <ul className="roboto-slab-text text-zinc-300 text-sm sm:text-base list-disc list-inside space-y-1">
            <li>REACT</li>
            <li>EXPRESS</li>
            <li>MONGOOSE</li>
            <li>JAVASCRIPT</li>
            <li>TAILWIND</li>
            <li>PYTHON</li>
          </ul>
        </div>

        {/* Education */}
        <div
          className="flex-shrink-0 w-[80%] sm:w-[320px] snap-center
          bg-zinc-900 border border-zinc-700 rounded-2xl p-6
          opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]
          transition delay-150 duration-300 ease-in-out hover:scale-105"
        >
          <h2 className="bebas-neue-regular text-xl text-fuchsia-400 mb-2">
            Education
          </h2>
          <p className="playfair-display-text text-zinc-300 text-sm sm:text-base">
            BACHELOR OF COMPUTER APPLICATIONS <br />
            AT SOM LALIT INSTITUTE OF COMPUTER APPLICATIONS
          </p>
        </div>

        {/* Interests */}
        <div
          className="flex-shrink-0 w-[80%] sm:w-[320px] snap-center
          bg-zinc-900 border border-zinc-700 rounded-2xl p-6
          opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_0.5s_forwards]
          transition delay-150 duration-300 ease-in-out hover:scale-105"
        >
          <h2 className="bebas-neue-regular text-xl text-rose-400 mb-2">
            Interests
          </h2>
          <p className="playfair-display-text text-zinc-300 text-sm sm:text-base">
            <ul className="roboto-slab-text text-zinc-300 text-sm sm:text-base list-disc list-inside space-y-1">
              <li>TYPESCRIPT</li>
              <li>NEXTJS</li>
              <li>ANGULAR</li>
              <li>AI/ML</li>
              <li>AUTOMATION</li>
              <li>AI AGENTS</li>
              <li>GEN AI</li>
            </ul>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Info;
