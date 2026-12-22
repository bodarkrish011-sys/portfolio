import socialData from "../data/Social.js";
import SocialCard from "../component/SocialCard.jsx";

function Social() {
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
            Connect With Me
          </h2>
          <span className="mx-auto block h-0.5 w-24 rounded-full bg-gradient-to-r from-indigo-900 via-violet-200 to-indigo-900 transition-all duration-500 group-hover:w-64" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {socialData.map((social, index) => (
            <div
              key={social.id}
              className="opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
              style={{ animationDelay: `${0.15 + index * 0.12}s` }}
            >
              {/* Hover effects sit on an inner layer so they don't clash with the entrance animation */}
              <div className="group relative h-full transition-transform duration-300 ease-out hover:-translate-y-2 focus-within:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none">
                {/* Gradient glow behind the card */}
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-200 via-indigo-950 to-sky-200 opacity-0 blur-[3px] transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />

                <div className="relative h-full overflow-hidden rounded-2xl bg-neutral-950 [&>*]:h-full">
                  <SocialCard
                    name={social.name}
                    description={social.description}
                    icon={social.icon}
                    link={social.link}
                  />
                  {/* Light sweep on hover */}
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-violet-100/10 to-transparent transition-all duration-700 group-hover:left-[120%] motion-reduce:hidden" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Social;