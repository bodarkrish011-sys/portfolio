function SocialCard({ name, description, icon: Icon, link }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full flex flex-col items-center text-center
                 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden
                 p-6 sm:p-8
                 transition-all duration-300 ease-in-out
                 hover:scale-[1.02] sm:hover:scale-105
                 hover:shadow-xl hover:shadow-gray-700/40
                 hover:border-gray-600"
    >
      <Icon className="text-4xl sm:text-5xl text-gray-300 mb-4 transition-colors duration-200 group-hover:text-violet-300/70" />

      <h3 className="roboto-slab-text text-lg sm:text-xl font-semibold text-white mb-2">
        {name}
      </h3>

      <p className="playfair-display-text text-gray-400 text-xs sm:text-sm leading-relaxed">
        {description}
      </p>
    </a>
  );
}

export default SocialCard;
