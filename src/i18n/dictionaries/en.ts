const en = {
  menu: {
    home: "Home",
    homeDescription: "Where it all starts.",
    about: "About",
    aboutDescription: "A bit more about me.",
    portfolio: "Portfolio",
    portifolioDescription: "Projects I've built.",
    timeline: "Timeline",
    timelineDescription: "My career path so far.",
    rock: "Rock",
    rockDescription: "Concerts I've been to and loved."
  },
  tribute: {
    message: "We share the same planet, the same sky, and the same future. Choose peace, not war. Technology should serve life. Not destruction.",
    date: "",
    url: "https://www.cbc.ca/news/canada/british-columbia/suspect-s-mother-victim-tumbler-ridge-mass-shooting-9.7085200"
  },
  seo: {
    title: "Rodrigo Bruner | Full-Stack Developer",
    description: "Rodrigo Bruner is a full-stack software engineer who builds software that works well and that people enjoy using."
  },
  home: {
    title: "Rodrigo Bruner",
    subtitle: "Full Stack Software Engineer",
    slogan: "Good code is like a good riff: simple, direct, and it works every time.",
    languageLabel: "Language",
    languageOptions: {
      en: "English",
      pt: "Portuguese",
    },
    links: {
      linkedin: "LinkedIn",
      github: "GitHub",
      twitter: "Twitter",
      ariaLabel: "Social media links",
      socialMidiaLabel: "Social media links",
    },
    about: {
      title: "I care about my code the same way I care about a good guitar solo: it's not about showing off, it's about having melody, rhythm, and attitude.",
    },
    portfolio: {
      title: "My Portfolio",
      github: "View on GitHub",
      projects: {
        vsd_ui: {
          title: "VSD-UI",
          company: "Company: Videosoft",
          description: "A shared component library I built for Angular, with over 85 reusable components used across every app in the company. It supports light and dark themes, has its own design tokens, and includes custom components for content editing and data visualization. Built with TypeScript, Angular, ng-packagr, Tiptap, and Chart.js, and shipped as a package through GitHub Packages."
        },
        vs_central: {
          title: "VSD-Central",
          company: "Company: Videosoft",
          description: "A modular platform with its own API, admin panel, background workers, and a real-time service. I built it with Bun, Node.js, Express, Angular, Prisma, and MariaDB, and connected it to AWS services like S3, SQS, and SES. Workers handle the heavy async jobs, and a separate service uses Socket.io to keep everything updating live. It runs on Docker, with CI/CD through GitHub Actions."
        },
        vs_food: {
          title: "VS Food",
          description: "A self-service kiosk app that went through three rewrites over the years: it started in JavaFX, moved to an Angular PWA with offline support, and finally landed on a cloud setup on AWS. Node.js handles the hardware side, like printing and card payments, plus a few microservices for managing queues. The back office runs on PHP with Slim and Eloquent.",
          company: "Company: Videosoft",
        },
        out_of_the_nest: {
          title: "Out of the Nest",
          description: "A mobile app that helps families find places that welcome them, like restaurants, parks, events, and pet-friendly spots.",
        },
        vehicle_reservation: {
          title: "Vehicle Reservation System ",
          description: "A web app for booking and managing vehicle reservations, built with .NET C# and Razor Pages.",
        },
        clever_owl: {
          title: "CleverOwl",
          description: "An iOS app built with Swift to help people organize their tasks without the usual complexity.",
        },
      },
    },
    timeline: {
      itens: [
        {
          id: "item1",
          type: "education",
          date: "Oct 2025",
          title: "Finished Mobile Solutions Development",
          location: "@ Conestoga",
          description: "I finished my mobile solution development course at Conestoga College.",
          image: "./assets/images/preview.png"
        },
        {
          id: "item2",
          type: "work",
          date: "May 2024",
          title: "Started Mobile Solutions Development",
          location: "@ Conestoga",
          description: "Started my program at Conestoga College."
        }
      ]
    },
    rock: {
      description: "Rock has always been an important part of my life. It's the soundtrack that inspires me, motivates me, and accompanies me in different moments. Whenever possible, I like to reconnect with that energy at concerts of the bands I enjoy, it's a way to recharge and live intense experiences that also drive me in my work as a developer.",
      shows: {
        alicecooper2026: {
          description: "Unbelievable! We loved every song in the concert; it was one hit after another.",
          date: "Nov 06, 2026",
        },
        twisted_sister2026: {
          description: "An incredible concert, with a great set list, lots of energy on stage, and great interaction with the audience.",
          date: "Oct 08, 2026",
        },
        acdc2026: {
          description: "The AC/DC concert in Toronto has been canceled after a severe thunderstorm caused “significant damage” to Rogers Stadium.",
          date: "Sep 16, 2026",
          moreText: "[ Read more ]",
          moreUrl: "https://www.cbc.ca/news/canada/toronto/acdc-concert-cancelled-rogers-stadium-9.7338010"
        },
        ironmaiden2026: {
          description: "The show's production was impressive, with an energetic and engaging performance by the band.",
          date: "Aug 30, 2026",
        },
        gunsnroses: {
          description: "Slash was incredible on stage, with memorable solos and an infectious stage presence.",
          date: "Aug 05, 2026",
        },
        lynyrd_skynyrd: {
          description: "Foreigner delivered a great opening act, and Lynyrd Skynyrd was full of energy and memorable classics.",
          date: "Jul 30, 2026",
        },
        motleycrue: {
          description: "Six Gun Sall and Tesla opened for Mötley Crüe, who delivered pure rock and energy on stage.",
          date: "Jul 22, 2026",
        },
        theoffspring: {
          description: "Jimmy Eat World surprised in the opening, and The Offspring made the audience roar with hits, laughs, and an unforgettable tribute to Ozzy Osbourne, pure emotion!",
          date: "Jul 23, 2025",
        },
        acdc2025: {
          description: "We traveled 9 hours from Waterloo to Cleveland to fulfill a dream. The Pretty Reckless set the stage on fire, and Angus Young made history with incredible solos, the best show of my life.",
          date: "May 28, 2025",
        },
        velhasvirgens: {
          description: "The legendary Brazilian rock band energized the crowd with sharp humor and lyrics full of attitude; between laughs and red faces, no one was left indifferent.",
          date: "Jan 27, 2024",
        },
        massacration: {
          description: "Even with a big delay, the energy was not lacking! The band perfectly embodied the characters, and surrounded by friends, every minute turned into pure fun.",
          date: "Nov 26, 2023",
        },
        kiss: {
          description: "What a spectacle! On their latest tour, the band proved they still had plenty of gas left: pyrotechnics, energy, and a stage presence that didn't let up from start to finish.",
          date: "Apr 25, 2023",
        },
        scorpions: {
          description: "I went without high expectations, but left impressed! Scorpions showed contagious energy and stage presence that made every second worthwhile.",
          date: "Apr 20, 2023",
        },
        deeppurple: {
          description: "Chip Trick and Tesla kicked things off in style, but when Deep Purple played “Smoke on the Water,” the crowd sang along, it was epic!",
          date: "Dec 12, 2017",
        }
      }
    },
    footer: {
      tagline: "Every note of this song is signed by Rodrigo Bruner, 2004–{year}.",
      contact: "Connect with me on LinkedIn"
    }
  },
};

export default en;
