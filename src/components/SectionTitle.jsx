function SectionTitle({ children }) {
  return (
    <div className="flex w-full items-center gap-4">
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-linear-to-r from-transparent to-[#ff8a00]/70"
      />
      <h2 className="whitespace-nowrap font-poppins text-xl font-semibold tracking-wide text-[#fff8f0] sm:text-2xl">
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-linear-to-l from-transparent to-[#ff8a00]/70"
      />
    </div>
  )
}

export default SectionTitle
