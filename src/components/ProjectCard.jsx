function ProjectCard({ href, name, description, category, image }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/5 no-underline backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.4)] transition-all duration-300 ease-out hover:scale-[1.02] hover:border-[#ff8a00] hover:shadow-[0_0_25px_rgba(255,138,0,0.35)]"
    >
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute inset-e-3 top-3 rounded-full border border-[#ff8a00]/60 bg-[#0f172a]/80 px-3 py-1 font-poppins text-xs font-semibold text-[#ff8a00] backdrop-blur-sm">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-poppins text-center text-lg font-semibold text-[#fff8f0]">{name}</h3>
        <p className="font-poppins text-sm leading-relaxed text-[#fff8f0]/80">
          {description}
        </p>
      </div>
    </a>
  )
}

export default ProjectCard
