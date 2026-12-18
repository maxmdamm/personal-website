export const translations = {
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über Mich',
      portfolio: 'Portfolio'
    },
    footer: {
      tagline: 'Student. Marketing & Finance. Datengetrieben.',
      navTitle: 'Navigation',
      contactTitle: 'Kontakt',
      socialTitle: 'Social'
    },
    home: {
      title: 'MAX DAMM',
      hero: {
        eyebrow: 'Hi, ich bin Max.',
        prefix: 'Ich bin',
        rotating: ['Student.', 'Head of Marketing & Finance.', 'Co-Founder von RENN.', 'Tool-Builder.', 'Notion Consultant.'],
        intro: 'Ich bringe Menschen, Prozesse und Daten so zusammen, dass am Ende ein Rennauto auf der Strecke steht. Und wo mir Werkzeuge fehlen, baue ich sie selbst.',
        ctaPrimary: 'Zum Portfolio',
        ctaSecondary: 'Über mich',
        scroll: 'Scrollen'
      },
      focus: [
        { icon: 'groups', title: 'Teams führen', desc: 'Bis August 2026 Team Principal des Lions Racing Teams, heute dort Head of Marketing & Finance.' },
        { icon: 'build', title: 'Tools bauen', desc: 'Wo Werkzeuge fehlen, schreibe ich sie selbst, zum Beispiel das CCBOM-Tool für unser Cost Event.' },
        { icon: 'workspace_premium', title: 'Notion', desc: 'Certified Notion Consultant: Strukturen und Workflows, die Teams wirklich nutzen.' },
        { icon: 'movie', title: 'Video & Sound', desc: 'Die kreative Seite: Schnitt und Sound Design mit DaVinci Resolve und Adobe Audition.' }
      ],
      spotlight: {
        eyebrow: 'Spotlight',
        title: 'CCBOM-Tool',
        cta: 'Auf GitHub ansehen',
        link: 'https://github.com/maxmdamm/automatic-ccbom',
        slides: [
          { icon: 'list_alt', title: 'Stückliste pflegen.', desc: 'Eine Web-App für das Formula Student Cost Event, in der das Team die komplette Stückliste an einem Ort pflegt.' },
          { icon: 'calculate', title: 'Kosten und CO2e rechnen.', desc: 'Das Tool rechnet Kosten und CO2e automatisch und zeigt, wo noch Lücken sind.' },
          { icon: 'description', title: 'Abgabe auf Knopfdruck.', desc: 'Die Abgabe-Dateien werden automatisch erzeugt. Damit kleinere Teams mehr holen als meine 35 von 150 Punkten.' }
        ]
      },
      works: {
        title: 'Ausgewählte Arbeiten.',
        subtitle: 'Vom Rennteam bis zum eigenen Code: Projekte, an denen ich wirklich gearbeitet habe.',
        filters: [
          { key: 'all', label: 'Alle' },
          { key: 'code', label: 'Code' },
          { key: 'team', label: 'Team' },
          { key: 'startup', label: 'Startup' }
        ],
        items: [
          { title: 'CCBOM-Tool', cat: 'code', icon: 'precision_manufacturing', logo: 'ccbom', tags: ['Python', 'FastAPI', 'SQLite'], link: 'https://github.com/maxmdamm/automatic-ccbom' },
          { title: 'RENN', cat: 'startup', icon: 'directions_run', logo: 'renn', tags: ['Co-Founder', 'Wearable', 'Biomechanik'], link: 'https://renn.fitness' },
          { title: 'maxmdamm.com', cat: 'code', icon: 'web', logo: 'md', tags: ['React', 'Tailwind CSS', 'Vite'], link: 'https://github.com/maxmdamm/personal-website' },
          { title: 'Lions Racing Team', cat: 'team', icon: 'sports_motorsports', img: 'team', logo: 'lions', tags: ['Leadership', 'Sponsoring', 'Events'] }
        ],
        all: 'Alle Projekte ansehen'
      },
      showcase: {
        title: 'Menschen. Prozesse. Daten.',
        desc: 'Ich studiere Technologie-orientiertes Management an der TU Braunschweig, bin Head of Marketing & Finance im Lions Racing Team, Co-Founder von RENN und Werkstudent im Marketing bei FRIDA e.V. Dazwischen: Code und ein bisschen Kreativität.',
        ctaPrimary: 'Lebenslauf ansehen',
        ctaSecondary: 'Portfolio'
      },
      skills: {
        title: 'Was ich mitbringe.',
        items: [
          { icon: 'flag', title: 'Teamführung', desc: 'Teamkoordination und Personalmanagement im Formula-Student-Team.' },
          { icon: 'handshake', title: 'Sponsoring & Events', desc: 'Sponsorenakquise und -betreuung, Eventmanagement vom Businessplan bis zur Umsetzung.' },
          { icon: 'campaign', title: 'Marketing', desc: 'Social Media, Performance Marketing, Kooperationen und Konkurrenzanalysen.' },
          { icon: 'code', title: 'Web & Code', desc: 'Python, JavaScript, React und Tailwind CSS. Dazu C und Git aus der 42 Piscine.' },
          { icon: 'dashboard_customize', title: 'Notion', desc: 'Certified Notion Consultant: Systeme, die Ordnung in Teams und Projekte bringen.' },
          { icon: 'graphic_eq', title: 'Video & Sound', desc: 'Videoschnitt und Sound Design mit DaVinci Resolve und Adobe Audition.' }
        ],
        more: 'Mehr erfahren'
      },
      roles: {
        title: 'Aktuelle Rollen.',
        subtitle: 'Was mich gerade beschäftigt.',
        items: [
          { icon: 'sports_motorsports', logo: 'lions', role: 'Head of Marketing & Finance', org: 'Lions Racing Team' },
          { icon: 'directions_run', logo: 'renn', role: 'Co-Founder', org: 'RENN' },
          { icon: 'campaign', role: 'Werkstudent Marketing', org: 'FRIDA e.V.' },
          { icon: 'school', role: 'Student, B.Sc. Technologie-orientiertes Management', org: 'TU Braunschweig' },
          { icon: 'workspace_premium', role: 'Certified Notion Consultant', org: 'Notion' }
        ]
      },
      quote: {
        eyebrow: 'Mein Motto',
        text: 'Si crees en ti, ni el cielo será tu límite.',
        translation: 'Wenn du an dich glaubst, ist nicht einmal der Himmel deine Grenze.',
      },
      stats: [
        { value: 11, label: 'Stationen im Lebenslauf' },
        { value: 13, label: 'Skills im Tech Arsenal' },
        { value: 5, label: 'Projekte im Portfolio' },
        { value: 3, suffix: '+', label: 'Jahre Praxiserfahrung' }
      ],
      follow: {
        title: 'Folge mir.',
        subtitle: 'Hier findest du mich außerhalb dieser Seite.',
        items: [
          { platform: 'LinkedIn', handle: 'in/maxmdamm', desc: 'Lebenslauf, Team und Projekte.', link: 'https://linkedin.com/in/maxmdamm' },
          { platform: 'YouTube', handle: '@maxmdamm', desc: 'Videos und die kreative Seite.', link: 'https://youtube.com/@maxmdamm' },
          { platform: 'Instagram', handle: '@maxmdamm', desc: 'Einblicke zwischendurch.', link: 'https://instagram.com/maxmdamm' },
          { platform: 'GitHub', handle: '@maxmdamm', desc: 'Code, Tools und diese Website.', link: 'https://github.com/maxmdamm' }
        ],
        open: 'Öffnen'
      },
      cta: {
        title: 'Lass uns reden.',
        desc: 'Projekt, Sponsoring oder einfach eine Frage? Schreib mir.',
        mail: 'hi@maxmdamm.com',
        primary: 'Mail schreiben',
        secondary: 'LinkedIn'
      }
    },
    about: {
      title1: "Der ",
      titleHighlight: "Lebenslauf",
      title2: ".",
      subtitle: "Si crees en ti, ni el cielo será tu límite.",
      description: "Ich studiere Technologie-orientiertes Management an der TU Braunschweig. Im Lions Racing Team war ich bis August 2026 Team Principal, seitdem bin ich Head of Marketing & Finance. Außerdem habe ich RENN mitgegründet und arbeite ich als Werkstudent im Marketing bei FRIDA e.V. Mein Ding: Menschen, Prozesse und Daten so zusammenzubringen, dass am Ende ein Rennauto auf der Strecke steht.\n\nWo mir Werkzeuge fehlen, baue ich sie selbst, wie das CCBOM-Tool für unser Cost Event. Außerdem bin ich Certified Notion Consultant. Und wenn ich nicht in der Werkstatt bin, lebe ich meine kreative Seite mit Video und Sound aus.",
      skills: ["Teamführung", "Sponsoring", "Eventmanagement", "Marketing", "Python", "JavaScript", "React", "Tailwind CSS", "C", "Git", "Notion", "DaVinci Resolve", "Adobe Audition"],
      techTitle: "Tech Arsenal",
      timeline: [
        {
          year: "heute",
          role: "Co-Founder",
          company: "RENN",
          logo: "renn",
          link: "https://renn.fitness",
          desc: "Startup für einen Biomechanik-Sensor für ambitionierte Läufer:innen. Ich verantworte Marketing und Finanzen."
        },
        {
          year: "08/2026 - heute",
          role: "Head of Marketing & Finance",
          company: "Lions Racing Team",
          logo: "lions",
          desc: "Seit August 2026 verantwortlich für Marketing und Finanzen des Formula-Student-Teams."
        },
        {
          year: "07/2026 - heute",
          role: "Werkstudent Marketing",
          company: "FRIDA e.V.",
          desc: "Werkstudent im Marketing."
        },
        {
          year: "2024 - 08/2026",
          role: "Team Principal & Formula Student",
          company: "Lions Racing Team",
          logo: "lions",
          desc: "Start im Bereich Organisation und Marketing (Businessplan & Eventmanagement). Von 2024 bis August 2026 Team Principal. Hauptaufgaben: Teamkoordination, Eventmanagement, Personalmanagement, Sponsorenakquise und -betreuung."
        },
        {
          year: "2024 - heute",
          role: "Student",
          company: "TU Braunschweig",
          desc: "B.Sc. Technologie-orientiertes Management. Fokus auf Marketing, Product Management, Logistic Management, Finance, Statistics, Data Science und wissenschaftliches Arbeiten."
        },
        {
          year: "2024 - 2025",
          role: "Marketing",
          company: "Designer Outlets Wolfsburg",
          desc: "Aufgaben umfassten Database Management, Social Media, Akquise von Kooperationspartnern, Performance Marketing, Eventmanagement, Product Management und Konkurrenzanalysen."
        },
        {
          year: "2024",
          role: "Piscine",
          company: "42 Wolfsburg",
          desc: "5 Wochen, über 15h, 7 Tage die Woche. Programmieren mit C. Erfolgreich bestanden!"
        },
        {
          year: "2023 - 2024",
          role: "Sales Consultant",
          company: "Comspot GmbH",
          desc: "Verkauf und Beratung für Apple-Produkte sowie Zubehör von Drittanbietern. Ernennung zum 'Apple Champion+ in Seed', inklusive Prüfungen über Apple-Produkte, Verkauf, Marketing und Psychologie."
        },
        {
          year: "2022 - 2023",
          role: "Moderator & Video/Sound Editor",
          company: "Wobstories",
          desc: "Sound Design und Editing mit Adobe Audition und DaVinci Resolve. Videoschnitt mit DaVinci Resolve."
        },
        {
          year: "2022 - 2023",
          role: "Fußballtrainer",
          company: "SSV Vorsfelde",
          desc: "Torwarttrainer. Fokus auf Taktik, Fitness und spezialisierte Torwartfähigkeiten."
        },
        {
          year: "2021 - 2023",
          role: "Barista & Barkeeper",
          company: "Superleggera & DIVA Agentur",
          desc: "Tagsüber als Barista und nachts als Barkeeper gearbeitet. Inklusive Einsätzen im VIP-Bereich des VFL Wolfsburg (Volkswagen Arena)."
        }
      ]
    },
    portfolio: {
      title: "Die Arbeit",
      subtitle: "Eine Auswahl an Projekten, an denen ich wirklich gearbeitet habe: vom Rennteam bis zum eigenen Code.",
      projects: [
        {
          title: "CCBOM-Tool",
          logo: "ccbom",
          desc: "Web-App für das Formula Student Cost Event: Stückliste pflegen, Kosten und CO2e rechnen, Lücken finden und die Abgabe-Dateien automatisch erzeugen. Damit kleinere Teams mehr holen als meine 35 von 150 Punkten.",
          tags: ["Python", "FastAPI", "JavaScript", "SQLite"],
          span: "md:col-span-2 md:row-span-2",
          imgClass: "bg-gradient-to-br from-orange/20 to-navy",
          link: "https://github.com/maxmdamm/automatic-ccbom"
        },
        {
          title: "Lions Racing Team",
          logo: "lions",
          desc: "Formula-Student-Team der TU Braunschweig. Bis August 2026 Team Principal (Teamkoordination, Personal, Events, Sponsorenakquise und -betreuung), seitdem Head of Marketing & Finance.",
          tags: ["Leadership", "Sponsoring", "Eventmanagement"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-br from-lightblue/20 to-navy"
        },
        {
          title: "maxmdamm.com",
          logo: "md",
          desc: "Diese Website: zweisprachig, animiert und selbst gebaut.",
          tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-bl from-orange/10 to-navy",
          link: "https://github.com/maxmdamm/personal-website"
        },
        {
          title: "RENN",
          desc: "Startup für einen Biomechanik-Sensor für ambitionierte Läufer:innen. Die Vision: Jeder Schritt wird sichtbar. Als Co-Founder verantworte ich Marketing und Finanzen.",
          tags: ["Co-Founder", "Wearable", "Biomechanik", "Marketing & Finance"],
          span: "md:col-span-2 md:row-span-1",
          imgClass: "bg-gradient-to-br from-[#8B2F2F] via-[#5a2433] to-navy",
          logo: "renn",
          link: "https://renn.fitness"
        },
        {
          title: "42 Piscine",
          desc: "Fünf Wochen Bootcamp an der 42 Wolfsburg, sieben Tage die Woche: Programmieren in C von null auf, peer-to-peer gelernt. Bestanden.",
          tags: ["C", "Shell", "Git"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-t from-lightblue/10 to-navy"
        }
      ]
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      portfolio: 'Portfolio'
    },
    footer: {
      tagline: 'Student. Marketing & Finance. Data-Driven.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      socialTitle: 'Social'
    },
    home: {
      title: 'MAX DAMM',
      hero: {
        eyebrow: "Hi, I'm Max.",
        prefix: "I'm a",
        rotating: ['Student.', 'Head of Marketing & Finance.', 'Co-Founder of RENN.', 'Tool Builder.', 'Notion Consultant.'],
        intro: 'I bring people, processes and data together so that a race car ends up on track. And where tools are missing, I build them myself.',
        ctaPrimary: 'See the portfolio',
        ctaSecondary: 'About me',
        scroll: 'Scroll'
      },
      focus: [
        { icon: 'groups', title: 'Leading teams', desc: 'Team Principal of the Lions Racing Team until August 2026, now its Head of Marketing & Finance.' },
        { icon: 'build', title: 'Building tools', desc: 'Where tools are missing, I write them myself, like the CCBOM tool for our Cost Event.' },
        { icon: 'workspace_premium', title: 'Notion', desc: 'Certified Notion Consultant: structures and workflows that teams actually use.' },
        { icon: 'movie', title: 'Video & Sound', desc: 'The creative side: editing and sound design with DaVinci Resolve and Adobe Audition.' }
      ],
      spotlight: {
        eyebrow: 'Spotlight',
        title: 'CCBOM Tool',
        cta: 'View on GitHub',
        link: 'https://github.com/maxmdamm/automatic-ccbom',
        slides: [
          { icon: 'list_alt', title: 'Manage the BOM.', desc: 'A web app for the Formula Student Cost Event where the team keeps the whole bill of materials in one place.' },
          { icon: 'calculate', title: 'Calculate cost and CO2e.', desc: 'The tool calculates cost and CO2e automatically and shows where gaps remain.' },
          { icon: 'description', title: 'Submission in one click.', desc: 'The submission files are generated automatically. So smaller teams can score more than my 35 of 150 points.' }
        ]
      },
      works: {
        title: 'Selected Work.',
        subtitle: 'From the race team to my own code: projects I actually worked on.',
        filters: [
          { key: 'all', label: 'All' },
          { key: 'code', label: 'Code' },
          { key: 'team', label: 'Team' },
          { key: 'startup', label: 'Startup' }
        ],
        items: [
          { title: 'CCBOM Tool', cat: 'code', icon: 'precision_manufacturing', logo: 'ccbom', tags: ['Python', 'FastAPI', 'SQLite'], link: 'https://github.com/maxmdamm/automatic-ccbom' },
          { title: 'RENN', cat: 'startup', icon: 'directions_run', logo: 'renn', tags: ['Co-Founder', 'Wearable', 'Biomechanics'], link: 'https://renn.fitness' },
          { title: 'maxmdamm.com', cat: 'code', icon: 'web', logo: 'md', tags: ['React', 'Tailwind CSS', 'Vite'], link: 'https://github.com/maxmdamm/personal-website' },
          { title: 'Lions Racing Team', cat: 'team', icon: 'sports_motorsports', img: 'team', logo: 'lions', tags: ['Leadership', 'Sponsoring', 'Events'] }
        ],
        all: 'See all projects'
      },
      showcase: {
        title: 'People. Processes. Data.',
        desc: 'I study Technology-oriented Management at TU Braunschweig, I am Head of Marketing & Finance at the Lions Racing Team, co-founder of RENN and a working student in marketing at FRIDA e.V. In between: code and a bit of creativity.',
        ctaPrimary: 'View the CV',
        ctaSecondary: 'Portfolio'
      },
      skills: {
        title: 'What I bring.',
        items: [
          { icon: 'flag', title: 'Leadership', desc: 'Team coordination and personnel management in a Formula Student team.' },
          { icon: 'handshake', title: 'Sponsoring & Events', desc: 'Sponsor acquisition and care, event management from business plan to execution.' },
          { icon: 'campaign', title: 'Marketing', desc: 'Social media, performance marketing, partnerships and competitive analysis.' },
          { icon: 'code', title: 'Web & Code', desc: 'Python, JavaScript, React and Tailwind CSS. Plus C and Git from the 42 Piscine.' },
          { icon: 'dashboard_customize', title: 'Notion', desc: 'Certified Notion Consultant: systems that bring order to teams and projects.' },
          { icon: 'graphic_eq', title: 'Video & Sound', desc: 'Video editing and sound design with DaVinci Resolve and Adobe Audition.' }
        ],
        more: 'Learn more'
      },
      roles: {
        title: 'Current Roles.',
        subtitle: 'What keeps me busy right now.',
        items: [
          { icon: 'sports_motorsports', logo: 'lions', role: 'Head of Marketing & Finance', org: 'Lions Racing Team' },
          { icon: 'directions_run', logo: 'renn', role: 'Co-Founder', org: 'RENN' },
          { icon: 'campaign', role: 'Working Student Marketing', org: 'FRIDA e.V.' },
          { icon: 'school', role: 'Student, B.Sc. Technology-oriented Management', org: 'TU Braunschweig' },
          { icon: 'workspace_premium', role: 'Certified Notion Consultant', org: 'Notion' }
        ]
      },
      quote: {
        eyebrow: 'My motto',
        text: 'Si crees en ti, ni el cielo será tu límite.',
        translation: 'If you believe in yourself, not even the sky is your limit.',
      },
      stats: [
        { value: 11, label: 'Stations in my CV' },
        { value: 13, label: 'Skills in the Tech Arsenal' },
        { value: 5, label: 'Projects in the portfolio' },
        { value: 3, suffix: '+', label: 'Years of hands-on experience' }
      ],
      follow: {
        title: 'Follow me.',
        subtitle: 'Where to find me beyond this page.',
        items: [
          { platform: 'LinkedIn', handle: 'in/maxmdamm', desc: 'CV, team and projects.', link: 'https://linkedin.com/in/maxmdamm' },
          { platform: 'YouTube', handle: '@maxmdamm', desc: 'Videos and the creative side.', link: 'https://youtube.com/@maxmdamm' },
          { platform: 'Instagram', handle: '@maxmdamm', desc: 'Glimpses in between.', link: 'https://instagram.com/maxmdamm' },
          { platform: 'GitHub', handle: '@maxmdamm', desc: 'Code, tools and this website.', link: 'https://github.com/maxmdamm' }
        ],
        open: 'Open'
      },
      cta: {
        title: "Let's talk.",
        desc: 'A project, sponsoring or just a question? Write me.',
        mail: 'hi@maxmdamm.com',
        primary: 'Send a mail',
        secondary: 'LinkedIn'
      }
    },
    about: {
      title1: "The ",
      titleHighlight: "CV",
      title2: ".",
      subtitle: "Si crees en ti, ni el cielo será tu límite.",
      description: "I study Technology-oriented Management at TU Braunschweig. At the Lions Racing Team I was Team Principal until August 2026 and have been Head of Marketing & Finance since. I also co-founded RENN and work as a working student in marketing at FRIDA e.V. My thing: bringing people, processes and data together so that a race car ends up on track.\n\nWhere tools are missing, I build them myself, like the CCBOM tool for our Cost Event. I am also a Certified Notion Consultant. And when I am not in the workshop, I get creative with video and sound.",
      skills: ["Leadership", "Sponsoring", "Event Management", "Marketing", "Python", "JavaScript", "React", "Tailwind CSS", "C", "Git", "Notion", "DaVinci Resolve", "Adobe Audition"],
      techTitle: "Tech Arsenal",
      timeline: [
        {
          year: "present",
          role: "Co-Founder",
          company: "RENN",
          logo: "renn",
          link: "https://renn.fitness",
          desc: "Startup building a biomechanics sensor for ambitious runners. I am responsible for marketing and finance."
        },
        {
          year: "08/2026 - present",
          role: "Head of Marketing & Finance",
          company: "Lions Racing Team",
          logo: "lions",
          desc: "Since August 2026 responsible for marketing and finance of the Formula Student team."
        },
        {
          year: "07/2026 - present",
          role: "Working Student Marketing",
          company: "FRIDA e.V.",
          desc: "Working student in marketing."
        },
        {
          year: "2024 - 08/2026",
          role: "Team Principal & Formula Student",
          company: "Lions Racing Team",
          logo: "lions",
          desc: "Started in Organisation and Marketing (Business Plan & Event Management). Team Principal from 2024 to August 2026. Main tasks: Team Coordination, Event Management, Personnel Management, Sponsor Acquisition."
        },
        {
          year: "2024 - present",
          role: "Student",
          company: "TU Braunschweig",
          desc: "B.Sc. Technology-oriented Management. Focus on Marketing, Product Management, Logistic Management, Finance, Statistics, Data Science and scientific methodology."
        },
        {
          year: "2024 - 2025",
          role: "Marketing",
          company: "Designer Outlets Wolfsburg",
          desc: "Tasks ranged from Database Management, Social Media, Cooperation Partner Acquisition, Event Management, Product Management, to Competitive Analysis."
        },
        {
          year: "2024",
          role: "Piscine",
          company: "42 Wolfsburg",
          desc: "5 weeks, 15+ hours a day, 7 days a week. Programming in C. Passed!"
        },
        {
          year: "2023 - 2024",
          role: "Sales Consultant",
          company: "Comspot GmbH",
          desc: "Sales and Consultant for Apple Products and third-party accessories. Became an 'Apple Champion+ in Seed', passing exams on Apple Products, Sales, Marketing, and Psychology."
        },
        {
          year: "2022 - 2023",
          role: "Moderator & Video/Sound Editor",
          company: "Wobstories",
          desc: "Sound Design and Editing with Adobe Audition and DaVinci Resolve. Video Editing with DaVinci Resolve."
        },
        {
          year: "2022 - 2023",
          role: "Soccer Coach",
          company: "SSV Vorsfelde",
          desc: "Goalkeeper coach. Focused on coaching tactics, fitness, and specialized goalie skills."
        },
        {
          year: "2021 - 2023",
          role: "Barista & Barkeeper",
          company: "Superleggera & DIVA Agentur",
          desc: "Worked as a Barista by day and Barkeeper by night. Included opportunities working in the upper VIP area of the VFL Wolfsburg (Volkswagen Arena)."
        }
      ]
    },
    portfolio: {
      title: "The Work",
      subtitle: "A selection of projects I actually worked on: from the race team to my own code.",
      projects: [
        {
          title: "CCBOM Tool",
          logo: "ccbom",
          desc: "Web app for the Formula Student Cost Event: manage the bill of materials, calculate cost and CO2e, find gaps and generate the submission files automatically. So smaller teams can score more than my 35 of 150 points.",
          tags: ["Python", "FastAPI", "JavaScript", "SQLite"],
          span: "md:col-span-2 md:row-span-2",
          imgClass: "bg-gradient-to-br from-orange/20 to-navy",
          link: "https://github.com/maxmdamm/automatic-ccbom"
        },
        {
          title: "Lions Racing Team",
          logo: "lions",
          desc: "TU Braunschweig's Formula Student team. Team Principal until August 2026 (team coordination, people, events, sponsor acquisition and care), Head of Marketing & Finance since.",
          tags: ["Leadership", "Sponsoring", "Event Management"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-br from-lightblue/20 to-navy"
        },
        {
          title: "maxmdamm.com",
          logo: "md",
          desc: "This website: bilingual, animated and built by me.",
          tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-bl from-orange/10 to-navy",
          link: "https://github.com/maxmdamm/personal-website"
        },
        {
          title: "RENN",
          desc: "Startup building a biomechanics sensor for ambitious runners. The vision: every step becomes visible. As co-founder I am responsible for marketing and finance.",
          tags: ["Co-Founder", "Wearable", "Biomechanics", "Marketing & Finance"],
          span: "md:col-span-2 md:row-span-1",
          imgClass: "bg-gradient-to-br from-[#8B2F2F] via-[#5a2433] to-navy",
          logo: "renn",
          link: "https://renn.fitness"
        },
        {
          title: "42 Piscine",
          desc: "Five-week bootcamp at 42 Wolfsburg, seven days a week: programming in C from scratch, peer-to-peer learning. Passed.",
          tags: ["C", "Shell", "Git"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-t from-lightblue/10 to-navy"
        }
      ]
    }
  }
};
