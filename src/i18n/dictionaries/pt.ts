const pt = {
  menu: {
    home: "Início",
    homeDescription: "Onde tudo começa.",
    about: "Sobre",
    aboutDescription: "Um pouco mais sobre mim.",
    portfolio: "Portfólio",
    portifolioDescription: "Projetos que eu construí.",
    timeline: "Linha do Tempo",
    timelineDescription: "Minha trajetória até aqui.",
    rock: "Rock",
    rockDescription: "Shows que eu fui e amei."
  },
  tribute: {
    message: "Nós compartilhamos o mesmo planeta, mesmo céu e mesmo futuro. Escolha paz não a guerra. A tecnologia deveria servir a vida não a destruição.",
    date: "2026-02-18",
    url: "https://g1.globo.com/mundo/noticia/2026/02/11/ataque-a-tiros-no-canada-atentados-sao-raros-no-pais-que-tem-leis-rigidas-para-o-porte-de-armas.ghtml"
  },
  seo: {
    title: "Rodrigo Bruner | Engenheiro de Software Full Stack",
    description: "Rodrigo Bruner é engenheiro de software full stack e gosta de construir software que funciona bem e que as pessoas gostam de usar."
  },
  home: {
    title: "Rodrigo Bruner",
    subtitle: "Engenheiro de Software Full Stack",
    slogan: "Código bom é como um bom riff: simples, direto, e funciona toda vez.",
    languageLabel: "Idioma",
    languageOptions: {
      en: "Inglês",
      pt: "Português",
    },
    links: {
      linkedin: "LinkedIn",
      github: "GitHub",
      twitter: "Twitter",
      ariaLabel: "Redes sociais",
      socialMidiaLabel: "Redes sociais",
    },
    about: {
      title: "Eu cuido do meu código do mesmo jeito que cuido de um bom solo de guitarra: não é sobre impressionar, é sobre ter melodia, ritmo e atitude.",
    },
    portfolio: {
      title: "Meu Portfólio",
      github: "Ver no GitHub",
      projects: {
        vsd_ui: {
          title: "VSD-UI",
          company: "Empresa: Videosoft",
          description: "Uma biblioteca de componentes que eu construí para Angular, com mais de 85 componentes reutilizáveis usados em todos os sistemas da empresa. Ela tem temas claro e escuro, design tokens próprios e componentes feitos sob medida para edição de conteúdo e visualização de dados. Construída com TypeScript, Angular, ng-packagr, Tiptap e Chart.js, e distribuída como pacote pelo GitHub Packages."
        },
        vs_central: {
          title: "VSD-Central",
          company: "Empresa: Videosoft",
          description: "Uma plataforma modular com API própria, painel administrativo, workers e um serviço de tempo real. Construí com Bun, Node.js, Express, Angular, Prisma e MariaDB, e integrei com serviços da AWS como S3, SQS e SES. Os workers cuidam dos processos assíncronos mais pesados, e um serviço separado usa Socket.io para manter tudo atualizado ao vivo. Roda em Docker, com CI/CD pelo GitHub Actions."
        },
        vs_food: {
          title: "VS Food",
          description: "Um app de totem de autoatendimento que passou por três gerações: começou em JavaFX, virou um PWA em Angular com suporte offline, e hoje roda em nuvem na AWS. O Node.js cuida da parte de hardware, como impressão e pagamento por cartão, além de alguns microsserviços para gerenciar filas. O sistema administrativo roda em PHP com Slim e Eloquent.",
          company: "Empresa: Videosoft",
        },
        out_of_the_nest: {
          title: "Out of the Nest",
          description: "Um aplicativo que ajuda famílias a encontrar lugares que recebem bem todo mundo, como restaurantes, parques, eventos e espaços que aceitam pets.",
        },
        vehicle_reservation: {
          title: "Vehicle Reservation System ",
          description: "Um sistema web para reservar e gerenciar veículos, construído com .NET C# e Razor Pages.",
        },
        clever_owl: {
          title: "CleverOwl",
          description: "Um app de iOS feito em Swift para ajudar as pessoas a organizarem suas tarefas sem a complicação de sempre.",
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
      description: "O rock sempre foi uma parte importante da minha vida. É a trilha sonora que me inspira, me motiva e me acompanha em diferentes momentos. Sempre que possível, gosto de me reencontrar com essa energia em shows das bandas que curto, é uma forma de me recarregar e viver experiências intensas que depois também me impulsionam no meu trabalho como desenvolvedor.",
      shows: {
        alicecooper2026: {
          description: "Incrível! Amamos cada música do show, foi um hit atrás do outro.",
          date: "06 nov, 2026",
        },
        twisted_sister2026: {
          description: "Um show incrível, com um ótimo setlist, muita energia no palco e ótima interação com o público.",
          date: "08 out, 2026",
        },
        acdc2026: {
          description: "Infelizmente, o show do AC/DC em Toronto foi cancelado depois que uma forte tempestade causou “danos significativos” ao Rogers Stadium.",
          date: "16 set, 2026",
          moreText: "[ Leia mais ]",
          moreUrl: "https://www.cbc.ca/news/canada/toronto/acdc-concert-cancelled-rogers-stadium-9.7338010"
        },
        ironmaiden2026: {
          description: "Impressionante a produção do show, com uma performance energética e envolvente da banda.",
          date: "30 ago, 2026",
        },
        gunsnroses: {
          description: "O Slash foi incrível no palco, com solos memoráveis e uma presença de palco contagiante.",
          date: "05 ago, 2026",
        },
        lynyrd_skynyrd: {
          description: "Foreigner fez uma grande abertura e Lynyrd Skynyrd, cheio de energia e clássicos memoráveis.",
          date: "30 jul, 2026",
        },
        motleycrue: {
          description: "Six Gun Sall e Tesla abriram oara Motley Crue, que entregou puro rock e energia no palco.",
          date: "22 jul, 2026",
        },
        theoffspring: {
          description: "Jimmy Eat World surpreendeu na abertura, e o The Offspring fez o público vibrar com hits, risadas e uma homenagem inesquecível a Ozzy Osbourne, pura emoção!",
          date: "23 jul, 2025",
        },
        acdc2025: {
          description: "Viajamos 9h de Waterloo a Cleveland para realizar um sonho. The Pretty Reckless incendiou o palco, e Angus Young fez história com solos incríveis, o melhor show da minha vida.",
          date: "28 mai, 2025",
        },
        velhasvirgens: {
          description: "A lendária banda de rock brasileira levantou o público com humor afiado e letras cheias de atitude, entre risadas e caras vermelhas, ninguém ficou indiferente.",
          date: "27 jan, 2024"
        },
        massacration: {
          description: "Mesmo com um grande atraso, a energia não faltou! A banda incorporou os personagens com perfeição e, cercado de amigos, cada minuto virou pura diversão.",
          date: "26 nov, 2023",
        },
        kiss: {
          description: "Que espetáculo! Na última turnê, a banda provou que ainda tinha fôlego de sobra: pirotecnia, energia e uma presença de palco que não parou do início ao fim.",
          date: "25 abr, 2023",
        },
        scorpions: {
          description: "Fui sem grandes expectativas, mas saí impressionado! O Scorpions mostrou uma energia contagiante e uma presença de palco que fez cada segundo valer a pena.",
          date: "20 abr, 2023",
        },
        deeppurple: {
          description: "Chip Trick e Tesla abriram com classe, mas quando o Deep Purple tocou “Smoke on the Water”, a multidão cantou em coro, foi épico!",
          date: "12 dez, 2017",
        }
      }
    },
    footer: {
      tagline: "Cada nota desta canção é assinada por Rodrigo Bruner, 2004–{year}.",
      contact: "Conecte-se comigo no LinkedIn"
    }
  },
};

export default pt;
