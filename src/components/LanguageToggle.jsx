import { FaGlobe } from 'react-icons/fa6'

function LanguageToggle({ language, onToggle }) {
  const isArabic = language === 'ar'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
      className="fixed top-4 inset-e-4 z-20 inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-[#ff8a00] bg-[#0f172a]/70 px-4 py-2 font-poppins text-sm font-bold text-[#fff8f0] backdrop-blur-md transition-all duration-300 ease-out hover:bg-[#ff8a00] hover:text-[#0f172a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8a00]"
    >
      <FaGlobe size={16} />
      {isArabic ? 'English' : 'عربي'}
    </button>
  )
}

export default LanguageToggle
