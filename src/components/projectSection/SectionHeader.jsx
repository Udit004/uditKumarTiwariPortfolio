// Reusable section header with consistent typographic hierarchy.
const SectionHeader = ({ eyebrow, title, highlight, subtitle }) => (
  <div className="text-center mb-12 md:mb-16">
    {eyebrow && (
      <p className="text-purple-300/80 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] mb-3">
        {eyebrow}
      </p>
    )}
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
      <span className="text-white">{title} </span>
      <span className="text-purple-300">
        {highlight}
      </span>
    </h2>
    <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed px-4">
      {subtitle}
    </p>
  </div>
);

export default SectionHeader;
