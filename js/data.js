
const UTEC_DATA = {
  institucion: {
    sigla: "UTEC",
    nombre: "Universidad de Ingeniería y Tecnología",
    slogan: "Innovación, ciencia y tecnología para transformar el futuro",
    periodo: "2027-I",
    sede: "Campus Lima — Barranco, Perú",
    correoInfo: "admision@utec.edu.pe",
    driveUrl: "https://drive.google.com/drive/my-drive"
  },
  diasSemana: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
  horasBloque: [
    { inicio: 7, fin: 8, texto: "07:00 - 08:00" },
    { inicio: 8, fin: 9, texto: "08:00 - 09:00" },
    { inicio: 9, fin: 10, texto: "09:00 - 10:00" },
    { inicio: 10, fin: 11, texto: "10:00 - 11:00" },
    { inicio: 11, fin: 12, texto: "11:00 - 12:00" },
    { inicio: 12, fin: 13, texto: "12:00 - 13:00" }
  ],
  carreras: [
  {
    "id": "marketing",
    "nombre": "Marketing Digital y Estrategia",
    "categoria": "Negocios",
    "costoCredito": 165,
    "gradiente": "linear-gradient(135deg, #be123c 0%, #e11d48 50%, #fb7185 100%)",
    "descripcion": "Domina estrategias de marca, analítica web, campañas digitales, SEO/SEM y comercio electrónico orientadas a resultados.",
    "promo": "Incluye laboratorio de analítica digital, casos reales de campañas y certificación en estrategia de marca.",
    "icon": "megaphone",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "MKT-101",
        "nombre": "Fundamentos de Marketing",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "MKT-102",
        "nombre": "Comportamiento del Consumidor",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "MKT-103",
        "nombre": "Comunicación y Redacción Publicitaria",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "MKT-104",
        "nombre": "Investigación de Mercados I",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "MKT-105",
        "nombre": "Estadística Aplicada al Marketing",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "MKT-106",
        "nombre": "Fundamentos de Economía y Empresa",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "MKT-107",
        "nombre": "Branding e Identidad de Marca",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "MKT-108",
        "nombre": "Taller de Diseño Publicitario",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "MKT-109",
        "nombre": "Ética y Responsabilidad Corporativa",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "MKT-201",
        "nombre": "Estrategias de Marketing Digital",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "MKT-202",
        "nombre": "Social Media y Community Management",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "MKT-203",
        "nombre": "SEO, SEM y Posicionamiento Web",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "MKT-204",
        "nombre": "Analítica Web y Métricas Digitales",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "MKT-205",
        "nombre": "Neuromarketing y Psicología de Ventas",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "MKT-206",
        "nombre": "E-Commerce y Embudos de Conversión",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "MKT-207",
        "nombre": "Trade Marketing y Gestión de Retail",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "MKT-208",
        "nombre": "Storytelling y Producción Audiovisual",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "MKT-209",
        "nombre": "Publicidad Programática y CRM",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "ciberseguridad",
    "nombre": "Ingeniería de Ciberseguridad",
    "categoria": "Tecnología",
    "costoCredito": 195,
    "gradiente": "linear-gradient(135deg, #07192f 0%, #0369a1 55%, #06b6d4 100%)",
    "descripcion": "Protege infraestructuras críticas, redes y aplicaciones con defensa en profundidad, forense digital y hacking ético.",
    "promo": "Prácticas en laboratorios virtualizados de SOC, seguridad Linux/Windows Server y respuesta ante incidentes.",
    "icon": "shield",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "CYB-101",
        "nombre": "Fundamentos de Ciberseguridad",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "CYB-102",
        "nombre": "Arquitectura de Computadoras",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "CYB-103",
        "nombre": "Matemática Discreta",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "CYB-104",
        "nombre": "Introducción a la Programación",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "CYB-105",
        "nombre": "Sistemas Operativos Linux I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "CYB-106",
        "nombre": "Fundamentos de Redes y Comunicaciones",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "CYB-107",
        "nombre": "Comunicación Técnica y Redacción",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "CYB-108",
        "nombre": "Laboratorio de Hardening Básico",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "CYB-109",
        "nombre": "Legislación y Ética Digital",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "CYB-201",
        "nombre": "Seguridad en Redes (CCNA I)",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "CYB-202",
        "nombre": "Administración de Windows Server",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "CYB-203",
        "nombre": "Criptografía Aplicada",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "CYB-204",
        "nombre": "Seguridad en Aplicaciones Web",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "CYB-205",
        "nombre": "Investigación de Incidentes",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "CYB-206",
        "nombre": "Análisis de Riesgos y Cumplimiento TI",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "CYB-207",
        "nombre": "Informática Forense Digital",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "CYB-208",
        "nombre": "Taller de Scripting en Python",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "CYB-209",
        "nombre": "Monitoreo y Detección en SOC",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "computacion",
    "nombre": "Ciencia de la Computación",
    "categoria": "Tecnología",
    "costoCredito": 200,
    "gradiente": "linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #38bdf8 100%)",
    "descripcion": "Crea software escalable, algoritmos de alto rendimiento y sistemas inteligentes con sólidas bases matemáticas.",
    "promo": "Formación intensiva en algoritmos, programación competitiva y desarrollo de sistemas desde el primer ciclo.",
    "icon": "code",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "CSC-101",
        "nombre": "Introducción a la Ciencia de la Computación",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "CSC-102",
        "nombre": "Programación I (C++ / Python)",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "CSC-103",
        "nombre": "Cálculo de una Variable",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "CSC-104",
        "nombre": "Estructuras Discretas I",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "CSC-105",
        "nombre": "Álgebra Lineal",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "CSC-106",
        "nombre": "Comunicación y Argumentación",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "CSC-107",
        "nombre": "Desarrollo de Proyectos de Software",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "CSC-108",
        "nombre": "Laboratorio de Control de Versiones",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "CSC-109",
        "nombre": "Pensamiento Crítico y Ética",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "CSC-201",
        "nombre": "Programación Orientada a Objetos",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "CSC-202",
        "nombre": "Estructuras de Datos y Algoritmos",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "CSC-203",
        "nombre": "Cálculo Vectorial",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "CSC-204",
        "nombre": "Estructuras Discretas II",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "CSC-205",
        "nombre": "Arquitectura de Computadores",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "CSC-206",
        "nombre": "Desarrollo Basado en Plataformas",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "CSC-207",
        "nombre": "Bases de Datos I",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "CSC-208",
        "nombre": "Taller de Programación Competitiva",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "CSC-209",
        "nombre": "Probabilidad y Estadística",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "sistemas",
    "nombre": "Ingeniería de Sistemas y TI",
    "categoria": "Tecnología",
    "costoCredito": 190,
    "gradiente": "linear-gradient(135deg, #0f172a 0%, #0284c7 60%, #2dd4bf 100%)",
    "descripcion": "Integra infraestructura cloud, arquitectura empresarial, desarrollo full-stack y gestión ágil de proyectos tecnológicos.",
    "promo": "Enfoque práctico en transformación digital, servidores empresariales y automatización de servicios TI.",
    "icon": "server",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "SIS-101",
        "nombre": "Introducción a la Ingeniería de Sistemas",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "SIS-102",
        "nombre": "Algoritmos y Lógica de Programación",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "SIS-103",
        "nombre": "Matemática Básica para Ingeniería",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "SIS-104",
        "nombre": "Organización y Gestión de Empresas",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "SIS-105",
        "nombre": "Fundamentos de Tecnologías Web",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "SIS-106",
        "nombre": "Hardware y Virtualización",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "SIS-107",
        "nombre": "Habilidades Comunicativas",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "SIS-108",
        "nombre": "Taller de Diagramación UML",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "SIS-109",
        "nombre": "Metodología de la Investigación",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "SIS-201",
        "nombre": "Programación Web Front-End",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "SIS-202",
        "nombre": "Modelamiento de Bases de Datos",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "SIS-203",
        "nombre": "Sistemas Operativos Empresariales",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "SIS-204",
        "nombre": "Redes de Datos y Conectividad",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "SIS-205",
        "nombre": "Análisis y Requerimientos de Sistemas",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "SIS-206",
        "nombre": "Estadística Descriptiva e Inferencial",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "SIS-207",
        "nombre": "Gestión de Proyectos Ágiles (Scrum)",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "SIS-208",
        "nombre": "Laboratorio de Git y Despliegue",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "SIS-209",
        "nombre": "Gobierno y Servicios de TI",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "datos",
    "nombre": "Ciencia de Datos e IA",
    "categoria": "Tecnología",
    "costoCredito": 205,
    "gradiente": "linear-gradient(135deg, #3b0764 0%, #7e22ce 55%, #06b6d4 100%)",
    "descripcion": "Convierte grandes volúmenes de datos en decisiones estratégicas mediante machine learning, visualización e IA aplicada.",
    "promo": "Domina Python, SQL, modelos predictivos e inteligencia artificial generativa con datasets reales.",
    "icon": "brain",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "DAT-101",
        "nombre": "Introducción a la Ciencia de Datos",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "DAT-102",
        "nombre": "Programación para Datos (Python)",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "DAT-103",
        "nombre": "Cálculo I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "DAT-104",
        "nombre": "Álgebra Lineal Aplicada",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "DAT-105",
        "nombre": "Estadística y Probabilidades I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "DAT-106",
        "nombre": "Fundamentos de Bases de Datos SQL",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "DAT-107",
        "nombre": "Ética de los Datos e IA",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "DAT-108",
        "nombre": "Taller de Notebooks Interactivos",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "DAT-109",
        "nombre": "Comunicación de Resultados",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "DAT-201",
        "nombre": "Visualización y Storytelling de Datos",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "DAT-202",
        "nombre": "Estructuras de Datos en Python",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "DAT-203",
        "nombre": "Inferencia Estadística",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "DAT-204",
        "nombre": "Matemática para Machine Learning",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "DAT-205",
        "nombre": "Ingeniería de Datos y ETL",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "DAT-206",
        "nombre": "Inteligencia Artificial Aplicada",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "DAT-207",
        "nombre": "Bases de Datos NoSQL",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "DAT-208",
        "nombre": "Laboratorio de Dashboards BI",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "DAT-209",
        "nombre": "Minería de Datos Exploratoria",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "industrial",
    "nombre": "Ingeniería Industrial",
    "categoria": "Ingeniería",
    "costoCredito": 180,
    "gradiente": "linear-gradient(135deg, #78350f 0%, #d97706 55%, #fbbf24 100%)",
    "descripcion": "Optimiza procesos productivos, cadena de suministro, calidad y costos combinando ingeniería, datos y liderazgo.",
    "promo": "Aprende Lean Manufacturing, simulación de procesos y analítica operativa aplicada a la industria.",
    "icon": "gear",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "IND-101",
        "nombre": "Introducción a la Ingeniería Industrial",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "IND-102",
        "nombre": "Cálculo I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "IND-103",
        "nombre": "Química General",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "IND-104",
        "nombre": "Dibujo de Ingeniería y CAD",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "IND-105",
        "nombre": "Programación Básica",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "IND-106",
        "nombre": "Comunicación Efectiva",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "IND-107",
        "nombre": "Seguridad y Salud Ocupacional",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "IND-108",
        "nombre": "Taller de Herramientas de Calidad",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "IND-109",
        "nombre": "Ética Profesional",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "IND-201",
        "nombre": "Estudio del Trabajo y Procesos",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "IND-202",
        "nombre": "Cálculo II",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "IND-203",
        "nombre": "Física I (Mecánica)",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "IND-204",
        "nombre": "Estadística Aplicada",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "IND-205",
        "nombre": "Contabilidad y Costos Industriales",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "IND-206",
        "nombre": "Termodinámica Básica",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "IND-207",
        "nombre": "Gestión de la Cadena de Suministro",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "IND-208",
        "nombre": "Laboratorio de Excel Avanzado",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "IND-209",
        "nombre": "Economía para Ingenieros",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "mecatronica",
    "nombre": "Ingeniería Mecatrónica",
    "categoria": "Ingeniería",
    "costoCredito": 195,
    "gradiente": "linear-gradient(135deg, #115e59 0%, #0f766e 50%, #0284c7 100%)",
    "descripcion": "Diseña robots autónomos, sistemas embebidos y soluciones de automatización industrial integrando mecánica, electrónica y control.",
    "promo": "Acceso a laboratorios de robótica, impresión 3D, microcontroladores y manufactura digital.",
    "icon": "robot",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "MEC-101",
        "nombre": "Introducción a la Mecatrónica",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "MEC-102",
        "nombre": "Cálculo I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "MEC-103",
        "nombre": "Física Mecánica",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "MEC-104",
        "nombre": "Dibujo Mecánico y Modelado 3D",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "MEC-105",
        "nombre": "Programación Estructurada (C)",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "MEC-106",
        "nombre": "Álgebra Lineal",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "MEC-107",
        "nombre": "Laboratorio de Prototipado",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "MEC-108",
        "nombre": "Taller de Soldadura y Ensamble",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "MEC-109",
        "nombre": "Comunicación Técnica",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "MEC-201",
        "nombre": "Circuitos Eléctricos I",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "MEC-202",
        "nombre": "Estática y Mecánica de Materiales",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "MEC-203",
        "nombre": "Cálculo Vectorial",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "MEC-204",
        "nombre": "Electricidad y Magnetismo",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "MEC-205",
        "nombre": "Sistemas Digitales",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "MEC-206",
        "nombre": "Manufactura Digital y CNC",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "MEC-207",
        "nombre": "Programación de Microcontroladores",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "MEC-208",
        "nombre": "Laboratorio de Sensores Actuadores",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "MEC-209",
        "nombre": "Instrumentación Industrial",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "administracion",
    "nombre": "Administración y Negocios Digitales",
    "categoria": "Negocios",
    "costoCredito": 160,
    "gradiente": "linear-gradient(135deg, #064e3b 0%, #059669 55%, #34d399 100%)",
    "descripcion": "Lidera startups y empresas modernas combinando finanzas, estrategia comercial, talento humano y tecnología.",
    "promo": "Simuladores empresariales, mentoría de emprendimiento y formación en finanzas y gestión digital.",
    "icon": "chart",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "ADM-101",
        "nombre": "Fundamentos de Administración",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "ADM-102",
        "nombre": "Matemática para los Negocios",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "ADM-103",
        "nombre": "Contabilidad Financiera I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "ADM-104",
        "nombre": "Microeconomía Aplicada",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "ADM-105",
        "nombre": "Comunicación Empresarial",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "ADM-106",
        "nombre": "Herramientas Digitales de Gestión",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "ADM-107",
        "nombre": "Liderazgo y Trabajo en Equipo",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "ADM-108",
        "nombre": "Taller de Modelo Canvas",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "ADM-109",
        "nombre": "Derecho Empresarial Básico",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "ADM-201",
        "nombre": "Estrategia y Negocios Digitales",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "ADM-202",
        "nombre": "Contabilidad de Costos",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "ADM-203",
        "nombre": "Macroeconomía y Entorno Global",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "ADM-204",
        "nombre": "Estadística para los Negocios",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "ADM-205",
        "nombre": "Gestión del Talento Humano",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "ADM-206",
        "nombre": "Fundamentos de Finanzas",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "ADM-207",
        "nombre": "Marketing para Emprendedores",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "ADM-208",
        "nombre": "Laboratorio de Power BI",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "ADM-209",
        "nombre": "Innovación y Emprendimiento",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  },
  {
    "id": "electronica",
    "nombre": "Ingeniería Electrónica",
    "categoria": "Ingeniería",
    "costoCredito": 185,
    "gradiente": "linear-gradient(135deg, #172554 0%, #1d4ed8 55%, #38bdf8 100%)",
    "descripcion": "Desarrolla hardware inteligente, telecomunicaciones, IoT y circuitos integrados para la industria conectada.",
    "promo": "Prácticas intensivas con osciloscopios, FPGAs, placas PCB y proyectos de Internet de las Cosas.",
    "icon": "chip",
    "ciclo1": [
      {
        "id": "c1_1",
        "codigo": "ELN-101",
        "nombre": "Introducción a la Ingeniería Electrónica",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c1_2",
        "codigo": "ELN-102",
        "nombre": "Cálculo I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Lunes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Lunes 09:00 - 11:00"
      },
      {
        "id": "c1_3",
        "codigo": "ELN-103",
        "nombre": "Física I",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Martes 07:00 - 09:00"
      },
      {
        "id": "c1_4",
        "codigo": "ELN-104",
        "nombre": "Álgebra Lineal",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Martes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Martes 09:00 - 11:00"
      },
      {
        "id": "c1_5",
        "codigo": "ELN-105",
        "nombre": "Programación en C",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Miércoles 07:00 - 09:00"
      },
      {
        "id": "c1_6",
        "codigo": "ELN-106",
        "nombre": "Fundamentos de Electricidad",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Jueves 07:00 - 09:00"
      },
      {
        "id": "c1_7",
        "codigo": "ELN-107",
        "nombre": "Laboratorio de Mediciones",
        "ciclo": 1,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Viernes 07:00 - 09:00"
      },
      {
        "id": "c1_8",
        "codigo": "ELN-108",
        "nombre": "Taller de Diseño de Circuitos PCB",
        "ciclo": 1,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 8,
        "horaFin": 10,
        "horarioTexto": "Lunes 08:00 - 10:00"
      },
      {
        "id": "c1_9",
        "codigo": "ELN-109",
        "nombre": "Redacción Científica",
        "ciclo": 1,
        "creditos": 3,
        "dia": "Miércoles",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Miércoles 11:00 - 13:00"
      }
    ],
    "ciclo2": [
      {
        "id": "c2_1",
        "codigo": "ELN-201",
        "nombre": "Análisis de Circuitos Eléctricos",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Lunes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Lunes 11:00 - 13:00"
      },
      {
        "id": "c2_2",
        "codigo": "ELN-202",
        "nombre": "Electrónica Digital I",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Martes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Martes 11:00 - 13:00"
      },
      {
        "id": "c2_3",
        "codigo": "ELN-203",
        "nombre": "Física II (Electromagnetismo)",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Miércoles",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Miércoles 09:00 - 11:00"
      },
      {
        "id": "c2_4",
        "codigo": "ELN-204",
        "nombre": "Ecuaciones Diferenciales",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Jueves 09:00 - 11:00"
      },
      {
        "id": "c2_5",
        "codigo": "ELN-205",
        "nombre": "Dispositivos Semiconductores",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Jueves 11:00 - 13:00"
      },
      {
        "id": "c2_6",
        "codigo": "ELN-206",
        "nombre": "Señales y Sistemas",
        "ciclo": 2,
        "creditos": 4,
        "dia": "Viernes",
        "horaInicio": 9,
        "horaFin": 11,
        "horarioTexto": "Viernes 09:00 - 11:00"
      },
      {
        "id": "c2_7",
        "codigo": "ELN-207",
        "nombre": "Fundamentos de IoT y Conectividad",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Viernes",
        "horaInicio": 11,
        "horaFin": 13,
        "horarioTexto": "Viernes 11:00 - 13:00"
      },
      {
        "id": "c2_8",
        "codigo": "ELN-208",
        "nombre": "Laboratorio de Simulación SPICE",
        "ciclo": 2,
        "creditos": 2,
        "dia": "Lunes",
        "horaInicio": 7,
        "horaFin": 9,
        "horarioTexto": "Lunes 07:00 - 09:00"
      },
      {
        "id": "c2_9",
        "codigo": "ELN-209",
        "nombre": "Arquitectura de Microprocesadores",
        "ciclo": 2,
        "creditos": 3,
        "dia": "Jueves",
        "horaInicio": 10,
        "horaFin": 12,
        "horarioTexto": "Jueves 10:00 - 12:00"
      }
    ]
  }
]
};

// Iconos vectoriales SVG limpios para cada carrera (sin enlaces externos rotos)
const UTEC_ICONS = {
  megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h2l4 5v-6l8-4V5L10 9H4a1 1 0 0 0-1 1z"/><path d="M19 8a4 4 0 0 1 0 6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z"/><path d="M9 12l2 2 4-4"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
  server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><line x1="7" y1="6.5" x2="7.01" y2="6.5"/><line x1="7" y1="17.5" x2="7.01" y2="17.5"/></svg>',
  brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><line x1="6.8" y1="7.2" x2="9.6" y2="9.8"/><line x1="17.2" y1="7.2" x2="14.4" y2="9.8"/><line x1="6.8" y1="16.8" x2="9.6" y2="14.2"/><line x1="17.2" y1="16.8" x2="14.4" y2="14.2"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1-2 2-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21h-2.8v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1-2-2 .1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3v-2.8h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1 2-2 .1.1a1.6 1.6 0 0 0 1.8.3 1.6 1.6 0 0 0 1-1.5V3h2.8v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1 2 2-.1.1a1.6 1.6 0 0 0-.3 1.8 1.6 1.6 0 0 0 1.5 1H21v2.8h-.2a1.6 1.6 0 0 0-1.4 1z"/></svg>',
  robot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3"/><line x1="12" y1="3" x2="12" y2="8"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13.5" r="1.2"/><circle cx="15" cy="13.5" r="1.2"/><line x1="9" y1="17" x2="15" y2="17"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="12" width="3" height="6" rx="1"/><rect x="11" y="8" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/></svg>',
  chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><rect x="10" y="10" width="4" height="4"/><line x1="9" y1="2" x2="9" y2="7"/><line x1="15" y1="2" x2="15" y2="7"/><line x1="9" y1="17" x2="9" y2="22"/><line x1="15" y1="17" x2="15" y2="22"/><line x1="2" y1="9" x2="7" y2="9"/><line x1="2" y1="15" x2="7" y2="15"/><line x1="17" y1="9" x2="22" y2="9"/><line x1="17" y1="15" x2="22" y2="15"/></svg>'
};

// Utilidad compartida de formato de moneda (Soles)
function formatoSoles(monto) {
  return "S/ " + Number(monto || 0).toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Utilidad compartida para detectar cruce exacto entre dos cursos
function hayCruceHorario(cursoA, cursoB) {
  return (
    cursoA.dia === cursoB.dia &&
    cursoA.horaInicio < cursoB.horaFin &&
    cursoB.horaInicio < cursoA.horaFin
  );
}

// Utilidad compartida para construir la tabla semanal Lunes-Viernes 07:00 - 13:00
function construirTablaHorarioHTML(cursosSeleccionados) {
  const dias = UTEC_DATA.diasSemana;
  const bloques = UTEC_DATA.horasBloque;

  // Mapa para celdas ya ocupadas por rowspan
  const ocupado = {};
  let html = '<div class="table-scroll"><table class="timetable"><thead><tr><th>Hora</th>';
  dias.forEach((d) => { html += `<th>${d}</th>`; });
  html += "</tr></thead><tbody>";

  bloques.forEach((b) => {
    html += `<tr><th class="time-col">${b.texto}</th>`;
    dias.forEach((dia) => {
      const key = `${dia}_${b.inicio}`;
      if (ocupado[key]) return;

      const curso = cursosSeleccionados.find(
        (c) => c.dia === dia && c.horaInicio === b.inicio
      );

      if (curso) {
        const span = Math.max(1, curso.horaFin - curso.horaInicio);
        for (let h = curso.horaInicio + 1; h < curso.horaFin; h++) {
          ocupado[`${dia}_${h}`] = true;
        }
        const cls = curso.ciclo === 1 ? "c1" : "c2";
        html += `<td rowspan="${span}">
          <div class="tt-block ${cls}">
            <span>${curso.codigo} · Ciclo ${curso.ciclo}</span>
            <strong>${curso.nombre}</strong>
            <small>${curso.horaInicio.toString().padStart(2, "0")}:00 - ${curso.horaFin.toString().padStart(2, "0")}:00 · ${curso.creditos} cr.</small>
          </div>
        </td>`;
      } else {
        html += "<td></td>";
      }
    });
    html += "</tr>";
  });

  html += "</tbody></table></div>";
  return html;
}

// Escape de texto para evitar inyección HTML accidental en resúmenes
function escaparHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Normalizador de usuario (insensible a mayúsculas y espacios extras)
function normalizarUsuario(texto) {
  return String(texto || "").trim().toLowerCase().replace(/\s+/g, " ");
}
