import { Link } from 'react-router-dom'
import { FaInstagram, FaYoutube, FaLinkedin, FaGithub } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'

const socials = [
  { name: 'LinkedIn', href: 'https://linkedin.com/in/maxmdamm', Icon: FaLinkedin },
  { name: 'YouTube', href: 'https://youtube.com/@maxmdamm', Icon: FaYoutube },
  { name: 'Instagram', href: 'https://instagram.com/maxmdamm', Icon: FaInstagram },
  { name: 'GitHub', href: 'https://github.com/maxmdamm', Icon: FaGithub }
]

export default function Footer() {
  const { language } = useLanguage()
  const t = translations[language].footer
  const nav = translations[language].nav
  const links = [
    { name: nav.home, path: '/' },
    { name: nav.about, path: '/about' },
    { name: nav.portfolio, path: '/portfolio' }
  ]

  return (
    <footer className="w-full z-10 glass-card border-t border-lightblue/10">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="text-2xl font-bold font-horizon tracking-widest text-offwhite hover:text-orange transition-colors">
            MD<span className="text-orange">.</span>
          </Link>
          <p className="mt-4 text-sm text-offwhite/60 max-w-xs">{t.tagline}</p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-lightblue font-semibold mb-4">{t.navTitle}</h4>
          <ul className="space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-offwhite/70 hover:text-orange transition-colors">{l.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-lightblue font-semibold mb-4">{t.contactTitle}</h4>
          <a href="mailto:hi@maxmdamm.com" className="text-sm text-offwhite/70 hover:text-orange transition-colors">hi@maxmdamm.com</a>
          <h4 className="text-xs uppercase tracking-widest text-lightblue font-semibold mt-6 mb-4">{t.socialTitle}</h4>
          <div className="flex items-center gap-5 text-offwhite/70">
            {socials.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" title={name} className="hover:text-orange transition-colors duration-300">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-lightblue/10">
        <div className="max-w-7xl mx-auto px-6 py-5 text-xs text-offwhite/60 font-semibold tracking-wide">
          © Max Damm 2026
        </div>
      </div>
    </footer>
  )
}
