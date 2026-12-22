import React from "react";

const Navbar = () => {
  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Info", id: "info" },
    { label: "Project", id: "project" },
    { label: "Social", id: "social" },
  ];

  return (
    <nav className="w-full sticky top-0 z-50 flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 py-3 gap-2 sm:gap-0 bg-gradient-to-r from-neutral-950 via-zinc-900 to-neutral-950 backdrop-blur-md border-b border-cyan-800/40 shadow-lg shadow-black/30 text-white">
      <a href="#home" className="black-ops-one-regular text-base sm:text-lg">
        &lt;dev/&gt;
      </a>

      <div className="bebas-neue-regular flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-6 roboto-slab-text text-xs sm:text-sm">
        {navLinks.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="relative group">
            {item.label}
            <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-white transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </a>
        ))}
      </div>

      <div className="w-full sm:w-auto flex justify-center">
        <a
          href="#contact"
          className="playfair-display-text text-xs sm:text-sm border border-white px-3 py-1 rounded-full transition delay-150 duration-300 ease-in-out hover:scale-110 hover:bg-white hover:text-black"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
