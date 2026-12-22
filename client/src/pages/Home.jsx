import React from "react";

const Home = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center bg-neutral-950 text-white px-4 overflow-hidden relative">
      {/* Background decorative blobs - spectrum across the palette */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-rose-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-sky-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Eyebrow tag */}
      <span
        className="roboto-slab-text text-xs sm:text-sm tracking-widest uppercase text-stone-300 border border-stone-600 px-4 py-1 rounded-full
        opacity-0 translate-y-4 animate-[fadeInUp_0.8s_ease-out_forwards]"
      >
        Welcome to my portfolio
      </span>

      {/* Main heading */}
      <h1
        className="bungee-regular text-4xl sm:text-6xl md:text-7xl text-center mt-6
        opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]"
      >
        Hi, I'm{" "}
        <span className="bg-blue-300/70 bg-clip-text text-transparent">
          KRISH BODAR
        </span>
      </h1>

      {/* Subheading */}
      <p
        className="playfair-display-text text-base sm:text-xl text-zinc-300 text-center mt-4 max-w-xl
        opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]"
      >
        Every great app started with one broken build.
      </p>

      {/* CTA Buttons */}
      <div
        className="flex flex-col sm:flex-row gap-4 mt-8
        opacity-0 translate-y-6 animate-[fadeInUp_0.8s_ease-out_0.6s_forwards]"
      >
        <a
          href="#project"
          className="bebas-neue-regular text-sm sm:text-base text-white px-6 py-2.5 rounded-full
          bg-gradient-r from-amber-500 via-orange-500 to-rose-500
          transition delay-150 duration-300 ease-in-out
          hover:-translate-y-1 hover:scale-110 hover:brightness-110
          active:scale-95 active:translate-y-0"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="bebas-neue-regular inline-block text-center text-sm sm:text-base border border-teal-400 text-teal-300 px-6 py-2.5 rounded-full
          transition delay-150 duration-300 ease-in-out
          hover:-translate-y-1 hover:scale-110 hover:bg-teal-400 hover:text-black
          active:scale-95 active:translate-y-0"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
};

export default Home;
