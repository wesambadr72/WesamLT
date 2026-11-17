import { useState } from 'react'
import {
  FaTelegram,
  FaLinkedinIn,
  FaXTwitter,
  FaGithub,
  FaInstagram,
  FaTiktok,
} from 'react-icons/fa6'
import LinkButton from './components/LinkButton.jsx'
import SupportButton from './components/SupportButton.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import SectionTitle from './components/SectionTitle.jsx'
import LanguageToggle from './components/LanguageToggle.jsx'
import PixelBlast from './components/PixelBlast.jsx'

// Static interface strings, keyed by language.
const UI_TEXT = {
  en: {
    siteTitle: "Wesam's Links",
    accounts: 'Accounts',
    projects: 'Projects',
    donation: 'Donation',
    outro: 'I Never Dream of Success, I Work for It.',
  },
  ar: {
    siteTitle: 'روابط وسام',
    accounts: 'الحسابات',
    projects: 'المشاريع',
    donation: 'الدعم',
    outro: 'أنا لا أحلم بالنجاح، بل أعمل لتحقيقه.',
  },
}

const LINKS = [
  {
    id: 'tele',
    href: 'https://t.me/Ws7h9',
    label: 'Telegram',
    labelAr: 'تلجرام',
    icon: <FaTelegram size={20} />,
  },
  {
    id: 'linked',
    href: 'https://www.linkedin.com/in/wesam-alluhaybi-280a4233a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    label: 'LinkedIn',
    labelAr: 'لينكد إن',
    icon: <FaLinkedinIn size={20} />,
  },
  {
    id: 'x',
    href: 'https://x.com/ws7__?t=S-SB8s0tCTILIH9-kTdINw&s=09',
    label: null,
    labelAr: null,
    icon: <FaXTwitter size={20} />,
    iconClassName: '',
  },
  {
    id: 'github',
    href: 'https://github.com/wesambadr72',
    label: 'GitHub',
    labelAr: 'قيت هب',
    icon: <FaGithub size={20} />,
  },
  {
    id: 'ig',
    href: 'https://www.instagram.com/bywesam7?cplk=MWk0Z2oxNmJqNDQzMg==',
    label: 'Instagram',
    labelAr: 'إنستغرام',
    icon: <FaInstagram size={20} />,
  },
  {
    id: 'tiktok',
    href: 'https://www.tiktok.com/@bywesam?_r=1&_t=ZS-9BRDYGan7g1',
    label: 'TikTok',
    labelAr: 'تيك توك',
    icon: <FaTiktok size={20} />,
  },
]

// Projects — edit this array to update the "Projects" section.
// Each project holds both the English and the Arabic text.
const PROJECTS = [
  {
    id: 'Hockey Arab',
    name: 'Hockey Arab',
    nameAr: 'هوكي بالعربية',
    description:
      'A bilingual Arabic/English NHL platform with live scores, schedules, standings, team pages.',
    descriptionAr:
      'منصة ثنائية اللغة (عربي/إنجليزي) لدوري NHL تتضمّن النتائج المباشرة والجداول والترتيب وصفحات الفرق.',
    category: 'Web',
    categoryAr: 'ويب',
    href: 'https://hockeyarab.online',
    image: '/images/hockeyarab.webp',
  },
  {
    id: 'Red Sizzle',
    name: 'Red Sizzle',
    nameAr: 'ريد سيزل',
    description: 'A landing page for fitness media platform showcasing professional weightlifting training videos and expert exercise guidance.',
    descriptionAr: 'صفحة هبوط رياضية تقدم فيديوهات احترافية لتدريبات رفع الأثقال وإرشادات متخصصة للتمارين.',
    category: 'landing page',
    categoryAr: 'صفحة هبوط',
    href: 'https://redsizzle.netlify.app/',
    image: '/images/redsizzle.webp',
  },
  {
    id: 'NURA',
    name: 'NURA',
    nameAr: 'نورا',
    description:
      'A landing page for NURA an arabic Creative studio make the ideas to a real impact product.',
    descriptionAr:
      'صفحة هبوط لـ نورا، استوديو إبداعي عربي يحوّل الأفكار إلى منتجات ذات تأثير حقيقي.',
    category: 'landing page',
    categoryAr: 'صفحة هبوط',
    href: 'https://nura1.netlify.app/',
    image: '/images/nura.webp',
  },
  {
    id: 'tabayun',
    name: 'Tabayun',
    nameAr: 'تباين',
    description: 'Tabayun is a legal search and comparison platform powered by AI.',
    descriptionAr: 'تباين منصة للبحث القانوني والمقارنة مدعومة بالذكاء الاصطناعي.',
    category: 'Platform',
    categoryAr: 'منصة',
    href: 'https://tabayun-frontend-prototype.vercel.app/ar',
    image: '/images/tabayun.webp',
  },
  {
    id: 'GeoDashboard',
    name: 'GeoDashboard',
    nameAr: 'جيو داشبورد',
    description:
      'GeoDashboard is an interactive web application that visualizes country-level geographic and socioeconomic data.',
    descriptionAr:
      'جيو داشبورد تطبيق ويب تفاعلي يعرض البيانات الجغرافية والاجتماعية والاقتصادية على مستوى الدول.',
    category: 'Dashboard',
    categoryAr: 'لوحة تحكم',
    href: 'https://geodashboard.pages.dev/',
    image: '/images/geodashboard.webp',
  },
  {
    id: 'RMZ',
    name: 'RMZ',
    nameAr: 'رمز',
    description:
      'A Cafe menu website that allows customers to browse items, with a control panel for the admin.',
    descriptionAr:
      'موقع لقائمة كافيه يتيح للعملاء تصفّح الأصناف، مع لوحة تحكم للإدارة.',
    category: 'Web Menu',
    categoryAr: 'منيو رقمي',
    href: 'http://rmz-cafe.web.app/',
    image: '/images/rmz.webp',
  },
  {
    id: 'aira',
    name: 'AIRA',
    nameAr: 'آيرا',
    description:
      'AIRA is a chat-first AI research assistant that analyzes documents, detects contradictions, and helps users make faster decisions.',
    descriptionAr:
      'آيرا مساعد بحث بالذكاء الاصطناعي يعتمد على المحادثة، يحلّل المستندات ويكشف التناقضات ويساعد المستخدمين على اتخاذ قرارات أسرع.',
    category: 'AI Web',
    categoryAr: 'ويب بالذكاء الاصطناعي',
    href: 'https://aira-front-three.vercel.app/',
    image: '/images/aira.webp',
  },
  {
    id: 'BunkerModel',
    name: 'Bunker Model',
    nameAr: 'بانكر موديل',
    description: 'AI-powered waste classification system using YOLOv8.',
    descriptionAr: 'نظام رؤية حاسوبية لتصنيف النفايات مدعوم بالذكاء الاصطناعي .',
    category: 'Computer Vision',
    categoryAr: 'رؤية حاسوبية',
    href: 'https://github.com/wesambadr72/BunkerModel',
    image: '/images/bunker.webp',
  },
  {
    id: 'OWLCAB',
    name: 'Crypto Bot',
    nameAr: 'كريبتو بوت',
    description:
      'Crypto bot is a Telegram-based crypto assistant delivers real-time price alerts and crypto news feed with AI Sentiments analysis.',
    descriptionAr:
      'كريبتو بوت مساعد عملات رقمية عبر تلجرام يقدّم تنبيهات الأسعار الفورية وأخبار العملات مع تحليل المشاعر بالذكاء الاصطناعي.',
    category: 'AI Bot',
    categoryAr: 'بوت ذكاء اصطناعي',
    href: 'https://t.me/owlcab',
    image: '/images/owl.webp',
  },
]

function App() {
  const [language, setLanguage] = useState('en')
  const isArabic = language === 'ar'
  const text = UI_TEXT[language]

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      lang={language}
      className="relative flex min-h-screen flex-col items-center bg-[#0f172a] px-4 py-12"
    >
      
      <div className="fixed inset-0 z-0 h-full w-full">
        <PixelBlast
          variant="square"
          pixelSize={4}
          color="#ff8a00"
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

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-10 rounded-2xl border border-white/20 bg-white/5 p-6 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.27)] sm:p-8">
      <LanguageToggle
        language={language}
        onToggle={() => setLanguage(isArabic ? 'en' : 'ar')}
      />

        <div className="flex flex-col items-center gap-4">
          <img
            src="/images/favicon.jpg"
            alt="Logo"
            className="h-24 w-24 rounded-[0_20px_0_20px] border-2 border-[#ff8a00] shadow-[0_0_10px_rgba(25,138,0,0.5)]"
          />
          <h1 className="text-center font-poppins text-3xl text-[#fff8f0]">
            {text.siteTitle}
          </h1>
        </div>

        <section className="flex w-full flex-col gap-6">
          <SectionTitle>{text.accounts}</SectionTitle>
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-2">
            {LINKS.map(({ id, href, label, labelAr, icon, iconClassName }) => (
              <LinkButton
                key={id}
                href={href}
                label={isArabic ? labelAr : label}
                icon={icon}
                iconClassName={iconClassName}
              />
            ))}
            <SupportButton href="https://ko-fi.com/wesam72" label={text.donation} />
          </div>
        </section>

        <section className="flex w-full flex-col gap-5">
          <SectionTitle>{text.projects}</SectionTitle>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                href={project.href}
                image={project.image}
                name={isArabic ? project.nameAr : project.name}
                description={isArabic ? project.descriptionAr : project.description}
                category={isArabic ? project.categoryAr : project.category}
              />
            ))}
          </div>
        </section>

        <p className="max-w-2xl text-center italic font-poppins text-base leading-relaxed text-[#fff8f0]/80">
          {text.outro}
        </p>
      </div>
    </div>
  )
}

export default App
