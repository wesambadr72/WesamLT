import { FaHeart } from 'react-icons/fa6'

function SupportButton({ href, label = 'Donation' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="col-span-2 z-10 inline-flex lg:col-span-2 cursor-pointer items-center justify-center gap-2 rounded-[1000px] border-[1.5px] border-[#ff8a00] px-4 py-2 font-poppins text-[15px] font-bold text-[#fff8f0] no-underline shadow-[0_4px_10px_rgba(0,0,0,0.4)] [transition:transform_0.5s_ease,background-color_0.5s_ease,box-shadow_0.5s_ease] hover:scale-[1.01] hover:bg-[#111111] hover:shadow-[0_6px_15px_rgba(254,225,145,0.2)]"
    >
      <FaHeart size={20} color="#ff8a00" />
      {label}
    </a>
  )
}

export default SupportButton