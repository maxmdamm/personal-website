export const translations = {
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über Mich',
      portfolio: 'Portfolio'
    },
    home: {
      title: 'MAX DAMM',
      subtitle1: 'Student. Team Principal. ',
      subtitleHighlight: 'Datengetrieben.',
      cards: [
        {
          title: "Über Mich",
          desc: "Der Lebenslauf. Team Principal Erfahrung.",
          icon: "engineering",
          link: "/about"
        },
        {
          title: "Portfolio",
          desc: "Echte Projekte: Tools, Teams und Code.",
          icon: "dashboard_customize",
          link: "/portfolio"
        }
      ]
    },
    about: {
      title1: "Der ",
      titleHighlight: "Lebenslauf",
      title2: ".",
      subtitle: "Si crees en ti, ni el cielo será tu límite.",
      description: "Ich studiere Technologie-orientiertes Management an der TU Braunschweig und leite als Team Principal das Lions Racing Team. Mein Ding: Menschen, Prozesse und Daten so zusammenzubringen, dass am Ende ein Rennauto auf der Strecke steht.\n\nWo mir Werkzeuge fehlen, baue ich sie selbst, wie das CCBOM-Tool für unser Cost Event. Außerdem bin ich Certified Notion Consultant. Und wenn ich nicht in der Werkstatt bin, lebe ich meine kreative Seite mit Video und Sound aus.",
      skills: ["Teamführung", "Sponsoring", "Eventmanagement", "Marketing", "Python", "JavaScript", "React", "Tailwind CSS", "C", "Git", "Notion", "DaVinci Resolve", "Adobe Audition"],
      techTitle: "Tech Arsenal",
      timeline: [
        {
          year: "2024 - heute",
          role: "Team Principal & Formula Student",
          company: "Lions Racing Team",
          desc: "Start im Bereich Organisation und Marketing (Businessplan & Eventmanagement). Seit 2024 Team Principal. Hauptaufgaben: Teamkoordination, Eventmanagement, Personalmanagement, Sponsorenakquise und -betreuung."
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
          desc: "Web-App für das Formula Student Cost Event: Stückliste pflegen, Kosten und CO2e rechnen, Lücken finden und die Abgabe-Dateien automatisch erzeugen. Damit kleinere Teams mehr holen als meine 35 von 150 Punkten.",
          tags: ["Python", "FastAPI", "JavaScript", "SQLite"],
          span: "md:col-span-2 md:row-span-2",
          imgClass: "bg-gradient-to-br from-orange/20 to-navy",
          link: "https://github.com/maxmdamm/automatic-ccbom"
        },
        {
          title: "Lions Racing Team",
          desc: "Team Principal des Formula-Student-Teams der TU Braunschweig: Teamkoordination, Personal, Events sowie Sponsorenakquise und -betreuung.",
          tags: ["Leadership", "Sponsoring", "Eventmanagement"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-br from-lightblue/20 to-navy"
        },
        {
          title: "maxmdamm.com",
          desc: "Diese Website: zweisprachig, animiert und selbst gebaut.",
          tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-bl from-orange/10 to-navy",
          link: "https://github.com/maxmdamm/personal-website"
        },
        {
          title: "42 Piscine",
          desc: "Fünf Wochen Bootcamp an der 42 Wolfsburg, sieben Tage die Woche: Programmieren in C von null auf, peer-to-peer gelernt. Bestanden.",
          tags: ["C", "Shell", "Git"],
          span: "md:col-span-3 md:row-span-1",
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
    home: {
      title: 'MAX DAMM',
      subtitle1: 'Student. Team Principal. ',
      subtitleHighlight: 'Data-Driven.',
      cards: [
        {
          title: "About Me",
          desc: "The CV. Team Principal experience.",
          icon: "engineering",
          link: "/about"
        },
        {
          title: "Portfolio",
          desc: "Real projects: tools, teams and code.",
          icon: "dashboard_customize",
          link: "/portfolio"
        }
      ]
    },
    about: {
      title1: "The ",
      titleHighlight: "CV",
      title2: ".",
      subtitle: "Si crees en ti, ni el cielo será tu límite.",
      description: "I study Technology-oriented Management at TU Braunschweig and lead the Lions Racing Team as Team Principal. My thing: bringing people, processes and data together so that a race car ends up on track.\n\nWhere tools are missing, I build them myself, like the CCBOM tool for our Cost Event. I am also a Certified Notion Consultant. And when I am not in the workshop, I get creative with video and sound.",
      skills: ["Leadership", "Sponsoring", "Event Management", "Marketing", "Python", "JavaScript", "React", "Tailwind CSS", "C", "Git", "Notion", "DaVinci Resolve", "Adobe Audition"],
      techTitle: "Tech Arsenal",
      timeline: [
        {
          year: "2024 - present",
          role: "Team Principal & Formula Student",
          company: "Lions Racing Team",
          desc: "Started in Organisation and Marketing (Business Plan & Event Management). Team Principal since 2024. Main tasks: Team Coordination, Event Management, Personnel Management, Sponsor Acquisition."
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
          desc: "Web app for the Formula Student Cost Event: manage the bill of materials, calculate cost and CO2e, find gaps and generate the submission files automatically. So smaller teams can score more than my 35 of 150 points.",
          tags: ["Python", "FastAPI", "JavaScript", "SQLite"],
          span: "md:col-span-2 md:row-span-2",
          imgClass: "bg-gradient-to-br from-orange/20 to-navy",
          link: "https://github.com/maxmdamm/automatic-ccbom"
        },
        {
          title: "Lions Racing Team",
          desc: "Team Principal of TU Braunschweig's Formula Student team: team coordination, people, events, plus sponsor acquisition and care.",
          tags: ["Leadership", "Sponsoring", "Event Management"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-br from-lightblue/20 to-navy"
        },
        {
          title: "maxmdamm.com",
          desc: "This website: bilingual, animated and built by me.",
          tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
          span: "md:col-span-1 md:row-span-1",
          imgClass: "bg-gradient-to-bl from-orange/10 to-navy",
          link: "https://github.com/maxmdamm/personal-website"
        },
        {
          title: "42 Piscine",
          desc: "Five-week bootcamp at 42 Wolfsburg, seven days a week: programming in C from scratch, peer-to-peer learning. Passed.",
          tags: ["C", "Shell", "Git"],
          span: "md:col-span-3 md:row-span-1",
          imgClass: "bg-gradient-to-t from-lightblue/10 to-navy"
        }
      ]
    }
  }
};
