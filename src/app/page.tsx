"use client";

import FramerMultiSlideCarousel from "@/components/Carousel";
import { SectionTitle } from "@/components/SectionTitle";
import { Timeline } from "@/components/Timeline";
import { TypingLoop } from "@/components/TypingText";
import { motion } from "motion/react";
import Image from "next/image";
import { FaAngular, FaBootstrap, FaCode, FaCss3Alt, FaDocker, FaDownload, FaFigma, FaGitAlt, FaGithub, FaHtml5, FaJava, FaLinkedin, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { SiExpress, SiFirebase, SiJest, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiPostgresql, SiPostman, SiTailwindcss, SiTypescript, SiVercel } from "react-icons/si";
import { TbBrandCSharp, TbRocket } from "react-icons/tb";

export default function Home() {
  const educationItems = [
    {
      year: 'Fev 2019 — Dez 2021',
      title: 'ETEC São Mateus - Informática para Internet',
      desc: `Base em desenvolvimento web, 
      lógica de programação, HTML, CSS, 
      JavaScript e bancos de dados.`
    },
    {
      year: 'Fev 2022 — Dez 2024',
      title: 'FATEC ZONA LESTE - Desenvolvimento de Software Multiplataforma',
      desc: `Formação voltada para desenvolvimento fullstack, 
      APIs REST, banco de dados, engenharia de software e 
      aplicações web modernas.`
    }
  ]

  const worksItems = [
    {
      year: 'Set 2024 — Set 2024',
      title: 'ORIT - Assistente em Desenvolvimento Back-end',
      desc: [
        'Desenvolvimento de APIs REST com Node.js e NestJS',
        'Criação e otimização de consultas MySQL',
        'Estruturação de tabelas e queries',
        'Manutenção e evolução de sistemas internos'
      ]
    },

    {
      year: 'Nov 2024 — Atual',
      title: 'Maitha Tech — Desenvolvedor Fullstack Trainee',
      desc: [
        'Desenvolvimento e manutenção de APIs REST',
        'Frontend com React, Angular e TypeScript',
        'Integração entre frontend e backend',
        'Otimização de consultas MongoDB',
        'Modelagem de dados e regras de negócio',
        'Code reviews e melhorias de arquitetura'
      ]
    }
  ]

  const skillSections = [
    {
      title: "Frontend",
      description: "Interfaces modernas e responsivas",
      skills: [
        { name: "React", icon: FaReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "TypeScript", icon: SiTypescript },
        { name: "Tailwind", icon: SiTailwindcss },
        { name: "Bootstrap", icon: FaBootstrap },
        { name: "Angular", icon: FaAngular },
        { name: "HTML5", icon: FaHtml5 },
        { name: "CSS3", icon: FaCss3Alt },
      ],
    },
    {
      title: "Backend",
      description: "APIs escaláveis e seguras",
      skills: [
        { name: "Node.js", icon: FaNodeJs },
        { name: "Express", icon: SiExpress },
        { name: "NestJS", icon: SiNestjs },
        { name: "Python", icon: FaPython },
        { name: "Java", icon: FaJava },
        { name: "C#", icon: TbBrandCSharp },
      ],
    },
    {
      title: "Databases",
      description: "Gerenciamento de dados",
      skills: [
        { name: "MongoDB", icon: SiMongodb },
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "MySQL", icon: SiMysql },
        { name: "Firebase", icon: SiFirebase },
      ],
    },
    {
      title: "DevOps",
      description: "Deploy e infraestrutura",
      skills: [
        { name: "Docker", icon: FaDocker },
        { name: "Vercel", icon: SiVercel },
      ],
    },
    {
      title: "Tools",
      description: "Ferramentas do dia a dia",
      skills: [
        { name: "Git", icon: FaGitAlt },
        { name: "GitHub", icon: FaGithub },
        { name: "Figma", icon: FaFigma },
        { name: "Postman", icon: SiPostman },
      ],
    },
    {
      title: "Testing",
      description: "Qualidade e testes",
      skills: [
        { name: "Jest", icon: SiJest },
      ],
    },
  ];

  const projectsSections = [
    {
      title: "Ecommerce",
      description: `Este projeto está em desenvolvimento e tem como objetivo criar 
      um Ecommerce completo, com funcionalidades de cadastro de produtos, 
      carrinho de compras, checkout e integração com gateway de pagamento.`,
      img: "/ecommerce.JPG",
      link: 'https://github.com/LeonardoLealAlbuquerque/NestJS-React-Ecommerce',
      technologies: [
        "React",
        "TypeScript",
        "NestJS",
        "SQL",
        "Jest"
      ]
    },
    {
      title: "AI Agent Sales",
      description: `Aplicação full stack que apoia equipes comerciais B2B na consulta 
      de clientes, pedidos, faturas e análise de risco de crédito. Conta com um 
      agente de IA conversacional em streaming integrado a uma base de conhecimento 
      vetorial (RAG) sobre políticas de negociação e operações REST para gestão comercial.`,
      img: '/AI_Agent_sales.png',
      link: "https://github.com/LeonardoLealAlbuquerque/AI_Agent_sales",
      technologies: [
        "React",
        "TypeScript",
        "Python",
        "FastAPI",
        "LangChain",
        "ChromaDB",
        "SQLite"
      ]
    },
    {
      title: "Gerenciador de Tarefas",
      description: `Este projeto é um Gerenciador de Tarefas que permite criar, 
      ler, atualizar e deletar tarefas. Com ele, é possível organizar tarefas e 
      acompanhar o status de cada uma, utilizando uma interface web (frontend) 
      e uma API REST (backend) desenvolvidos com tecnologias modernas.`,
      img: "/gerenciador_tarefas.png",
      link: "https://github.com/LeonardoLealAlbuquerque/Desafio-Gerenciador-Tarefas",
      technologies: [
        "React",
        "Express",
        "TypeScript",
        "Node.js",
        "SQL",
        "SQLite"
      ]
    },
    {
      title: "Tela de Login com Spring Boot + React",
      description: `Este projeto é uma tela de login desenvolvida com Spring Boot no backend e React no frontend. Ele permite que os usuários façam login em uma aplicação web, utilizando autenticação baseada em JWT (JSON Web Token) para garantir a segurança das informações.`,
      img: "/Login_springboot.png",
      link: "https://github.com/LeonardoLealAlbuquerque/Tela_Login_Spring_React-main",
      technologies: [
        "React",
        "Java",
        "Spring Boot",
        "Spring Security",
        "JWT",
        "H2"
      ]
    },
    {
      title: "Marvel API",
      description: `Projeto focado no consumo da API da Marvel, onde é possível 
      pesquisar personagens, visualizar detalhes, histórias em que participam e 
      até utilizar um botão que embaralha as consultas para exibir personagens 
      aleatórios.`,
      img: "/marvel_banner.png",
      link: "https://github.com/LeonardoLealAlbuquerque/Marvel_API-main",
      technologies: [
        "React",
        "TypeScript",
        "Marvel API",
        "CSS"
      ]
    },
    {
      title: "UpTeses",
      description: `É um sistema que permite os usuarios se cadastrarem 
      e realizarem login no sistema para que possam postar teses que ficarão 
      visíveis para outros usuarios.`,
      img: "/upTeses.JPG",
      link: "https://github.com/LeonardoLealAlbuquerque/UpTeses-REUPLOAD",
      technologies: [
        "Javascript",
        "Node.js",
        "Handlebars",
        "Bootstrap",
        "MongoDB"
      ]
    },
    {
      title: "Quiz JS Puro",
      description: "Quiz com 10 perguntas sobre alguams matérias feito com com Javascript puro",
      img: "/quizJSPuro.JPG",
      link: "https://github.com/LeonardoLealAlbuquerque/Qccuiz-JS_Puro-master",
      technologies: [
        "Javascript",
        "HTML",
        "CSS"
      ]
    },
  ]

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-linear-to-br from-slate-950 via-blue-950 to-background ">

      <main className="flex flex-1 w-full flex-col items-center justify-between ">
        <section
          id="about"
          className="
            min-h-screen
            p-[6rem_9%_2rem]
            flex flex-col
            md:flex-row
            items-center
            justify-center
            gap-10
          "
        >
          <motion.div
            key="about-me"
            className="max-w-240 pr-8"
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -40, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-[3.2rem] font-bold leading-[1.3]">Olá, eu sou <span>Leonardo Leal</span></h1>
            {TypingLoop()}
            <p className="text-[1.2rem] m-[2rem_0]">Desenvolvedor Fullstack Júnior focado em criação de aplicações web modernas, APIs REST e integração entre frontend e backend.
              Atuo com Node.js, NestJS, React, Angular e TypeScript, desenvolvendo soluções escaláveis com foco em performance, organização de código e experiência do usuário.</p>
            <div className="flex gap-4">
              <a
                href="https://github.com/LeonardoLealAlbuquerque"
                className="
                  size-14 flex items-center justify-center
                  border-2 border-(--main-color)
                  rounded-full
                  text-(--main-color)
                  hover:bg-(--main-color)
                  hover:text-white
                  hover:scale-110
                  hover:shadow-[0_0_15px_var(--main-color)]
                  transition-all duration-300
                "
              >
                <FaGithub size={28} />
              </a>
              <a
                href="https://www.linkedin.com/in/leonardo-leal-de-albuquerque/"
                className="
                  size-14 flex items-center justify-center
                  border-2 border-(--main-color)
                  rounded-full
                  text-(--main-color)
                  hover:bg-(--main-color)
                  hover:text-white
                  hover:scale-110
                  hover:shadow-[0_0_15px_var(--main-color)]
                  transition-all duration-300
                ">
                <FaLinkedin size={28} />
              </a>
            </div>
            <div className="flex gap-4 mt-6 mb-6">
              <a
                href="/Leonardo_Leal_de_Albuquerque.pdf"
                download
                className="
                  bg-(--main-color) text-background p-4 rounded-xl flex gap-2 items-center
                  cursor-pointer hover:bg-(--main-color)
                  hover:text-white
                  hover:scale-110
                  hover:shadow-[0_0_15px_var(--main-color)]
                  transition-all duration-300">
                <FaDownload /> Baixar CV
              </a>
            </div>
          </motion.div>
          <motion.div
            key="image"
            className="relative"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative p-2 rounded-full overflow-hidden">
              <Image
                src="/personal_image.jpg"
                width={1200}
                height={1200}
                alt="Perfil"
                className="rounded-full border-4 border-white/5"
              />
            </div>
          </motion.div>
        </section>
        <motion.section
          id="skills"
          className="mx-[9%]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut"
          }}
          viewport={{
            once: true,
            amount: 0.2
          }}
        >
          <SectionTitle
            title="SKILLS"
            icon={<FaCode />}
          />
          <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 gap-4 md:auto-rows-[18rem]">
            {skillSections.map((section, i) => (
              <div key={i} className="flex flex-col rounded-xl p-4 border backdrop-blur-xl
                transition-all duration-300 overflow-hidden bg-linear-to-br
              from-blue-950/40 to-slate-950/30 border-blue-500/25 hover:border-blue-400/60">
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-2xl font-bold">{section.title}</h3>
                  <p className="text-gray-400 text-sm ml-auto">
                    {section.description}
                  </p>
                </div>

                <FramerMultiSlideCarousel
                  breakpoints={{
                    0: { slidesToShow: 2 },
                    640: { slidesToShow: 3 },
                    1024: { slidesToShow: 3.5 },
                  }}
                >
                  {section.skills.map((skill, j) => {
                    const Icon = skill.icon;

                    return (
                      <div
                        key={j}
                        className="
                          group
                          bg-slate-900 rounded-lg p-6 flex flex-col items-center justify-center
                          border border-slate-800
                          hover:border-(--main-color)
                          transition
                        "
                      >
                        <Icon
                          className="
                            w-10 h-10 mb-3
                            text-gray-300
                            group-hover:text-(--main-color)
                            group-hover:filter-[drop-shadow(0_0_10px_var(--main-color))]
                            transition
                          "
                        />
                        <span className="text-sm">{skill.name}</span>
                      </div>
                    );
                  })}
                </FramerMultiSlideCarousel>

              </div>
            ))}
          </div>
        </motion.section>
        <motion.section
          id="experience"
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 py-20 mx-[9%]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <Timeline
            title="FORMAÇÃO"
            items={educationItems}
          />

          <Timeline
            title="EXPERIÊNCIA"
            items={worksItems}
          />

        </motion.section>
        <motion.section
          id="projects"
          className="relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="relative mx-[9%] z-10">
            <SectionTitle
              title="PROJETOS"
              icon={<TbRocket />}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              {projectsSections.map((project, i) => {
                return (
                  <a
                    key={i}
                    href={project.link}
                    className="
                      mt-3
                      bg-background
                      border
                      hover:border-(--main-color)
                      hover:shadow-[8px_8px_0px_var(--main-color)]
                      transition-all duration-500
                      hover:-translate-y-2
                      overflow-hidden
                    "
                  >
                    <div className="relative w-full aspect-video overflow-hidden">
                      <Image
                        src={project.img}
                        fill
                        className="object-cover"
                        alt={project.title}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-2xl mb-2">
                        {project.title}
                      </h3>

                      <p className="leading-relaxed wrap-break-word">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="
                              px-3 py-1
                              text-xs font-medium
                              rounded-full
                              bg-slate-800
                              border border-slate-700
                              text-slate-300
                              transition-all duration-300
                              hover:bg-(--main-color)
                              hover:border-(--main-color)
                              hover:text-white
                              hover:shadow-[0_0_10px_var(--main-color)]
                            "
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        </motion.section>
      </main >
    </div >
  );
}
