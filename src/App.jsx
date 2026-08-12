import {
  FaTelegram,
  FaLinkedinIn,
  FaXTwitter,
  FaGithub,
  FaInstagram,
} from 'react-icons/fa6'
import LinkButton from './components/LinkButton.jsx'
import SupportButton from './components/SupportButton.jsx'
import PixelBlast from './components/PixelBlast.jsx'

const LINKS = [
  {
    id: 'tele',
    href: 'https://t.me/Ws7h9',
    label: 'Telegram',
    icon: <FaTelegram size={20} />,
  },
  {
    id: 'linked',
    href: 'https://www.linkedin.com/in/wesam-alluhaybi-280a4233a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    label: 'LinkedIn',
    icon: <FaLinkedinIn size={20} />,
  },
  {
    id: 'x',
    href: 'https://x.com/ws7__?t=S-SB8s0tCTILIH9-kTdINw&s=09',
    label: null,
    icon: <FaXTwitter size={20} />,
    iconClassName: '',
  },
  {
    id: 'github',
    href: 'https://github.com/wesambadr72',
    label: 'GitHub',
    icon: <FaGithub size={20} />,
  },
  {
    id: 'ig',
    href: 'https://www.instagram.com/ws7h_?igsh=MWR1b3FnN2ppbjVkdQ==',
    label: 'Instagram',
    icon: <FaInstagram size={20} />,
  },
  {
    id: 'cr',
    href: 'https://link.clashroyale.com/?supercell_id&p=47-25481998-5c96-4b05-b3fc-3daa696b700c',
    label: 'Clash Royal',
    icon: <img src="/images/image.png" alt="Clash Royale" className="m-auto h-6 w-6 p-0" />,
  },
]

function App() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-black">
      <div className="fixed inset-0 z-0 w-full h-full">
        <PixelBlast
          variant="square"
          pixelSize={4}
          color="#FFFFFF"
          patternScale={2}
          patternDensity={1}
          pixelSizeJitter={0}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid={false}
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.5}
          edgeFade={0.25}
          transparent
        />
      </div>
        <div className="relative z-10 w-105 max-w-[90vw] flex flex-col items-center gap-6 rounded-2xl border border-white/20 bg-white/5 p-8 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.27)]">
        <div className="flex flex-col items-center gap-4">
          <img
            src="/images/FirstLogov2.png"
            alt="Logo"
            className="h-24 w-24 rounded-[0_20px_0_20px] border-2 border-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          />
          <h1 className="text-center font-poppins text-3xl text-white italic">
            Wesam&apos;s Links
          </h1>
        </div>

        <div className="grid grid-cols-[auto_auto] gap-2.5">
          {LINKS.map(({ id, href, label, icon, iconClassName }) => (
            <LinkButton
              key={id}
              href={href}
              label={label}
              icon={icon}
              iconClassName={iconClassName}
            />
          ))}
          <SupportButton href="https://ko-fi.com/wesam72" />
        </div>
      </div>


    </div>
  )
}

export default App