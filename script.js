// ============================================
// SISTEMA DE TRADUÇÃO MULTILÍNGUE
// ============================================

const translations = {
    pt: {
        skipToContent: "Pular para o conteúdo",
        loadingProfile: "CARREGANDO PERFIL...",
        loadingReady: "PRONTO!",
        loadingSkip: "CLIQUE OU ESC PARA PULAR",

        // Navegação
        home: "Início",
        skills: "Habilidades",
        projects: "Projetos",
        experience: "Experiência",
        certificates: "Certificados",
        about: "Sobre",
        contact: "Contato",

        // Hero Section
        heroTitle: "Igor <span class='highlight'>Alexandre</span>",
        heroSubtitle: "Analista de Dados Júnior",
        heroDescription: "Atuo na transformação de dados em análises, dashboards e insights com SQL, Power BI, Python e R. Minha formação em Ciência da Computação e experiência em TI me dão uma visão técnica sobre infraestrutura, automação e qualidade da informação.",
        viewProjects: "Ver Projetos",
        contactMe: "Entre em Contato",

        // Títulos das seções
        sectionSkills: "Habilidades",
        sectionProjects: "Projetos",
        sectionExperience: "Experiência Profissional",
        sectionCertificates: "Certificados",
        sectionAbout: "Sobre Mim",
        sectionContact: "Entre em Contato",

        // Projetos
        project1Title: "Análise de Dados - League of Legends (Early Game)",
        project1Desc: "Projeto de Data Analytics que investiga quais fatores dos primeiros 10 minutos de partidas ranked mais influenciam a vitória, combinando tratamento de dados em R, validação com SQL e um dashboard interativo no Power BI.",

        project2Title: "Análise Preditiva em eSports - Previsão de Vitória em LoL",
        project2Desc: "Modelo de Machine Learning que prevê o vencedor de partidas Challenger de League of Legends usando dados dos primeiros 10 minutos, medindo o efeito \"bola de neve\" no early game com 89% de acurácia.",

        project3Title: "Previsão de Churn — Telco Customer Dataset",
        project3Desc: "Construir um modelo classificatório que identifique clientes com risco de churn, priorizando recall sobre precision — a lógica de negócio adotada foi: deixar passar um cliente que vai cancelar (falso negativo) é mais caro do que oferecer uma ação de retenção a alguém que não ia cancelar mesmo (falso positivo).",

        project4Title: "Lumi - Plataforma de Análise de Currículos com IA",
        project4Desc: "Desenvolvimento de um site para análise automatizada de currículos com integração da Gemini AI para fornecer feedback inteligente sobre candidaturas.",

        project5Title: "Modelagem Preditiva para Agricultura",
        project5Desc: "Projeto de Machine Learning com 2.200 amostras de solo (N, P, K e pH) que utiliza Regressão Logística Multinomial para prever a cultura ideal e identificar o Potássio (K) como a variável mais determinante (F1-score: 0,239).",

        // Links dos projetos
        videoPresentation: "Vídeo Apresentativo",
        demo: "Demo",
        code: "Repositório",
        repoSoon: "Repositório em Breve",

        // Experiência
        exp1Date: "ABR 2025 – ATUAL",
        exp1Title: "Analista de T.I",
        exp1Desc1: "Suporte técnico a sistemas e infraestrutura de TI",
        exp1Desc2: "Apoio na resolução de problemas relacionados a hardware e software",
        exp1Desc3: "Manutenção preventiva e corretiva de equipamentos",
        exp2Date: "SET 2024 – DEZ 2024",
        exp2Title: "Caixa",
        exp2Desc1: "Atendimento ao cliente no caixa, garantindo precisão e eficiência nas transações",
        exp3Date: "2023 – ATUAL",
        exp3Title: "Freelancer",
        exp3Subtitle: "Produção de Websites",
        exp3Desc1: "Desenvolvimento de sites personalizados, incluindo planejamento, design responsivo e implementação",
        exp3Desc2: "Experiência em gerenciamento de projetos e entrega de soluções digitais sob medida para clientes regionais",

        // Certificados
        verifyCertificate: "Verificar",
        cert1Date: "DEZ 2026",
        cert1Meta: "Certificado de Curso · Google Career Certificates",
        cert2Date: "NOV 2026",
        cert2Meta: "Declaração de Conclusão · 4h",
        cert3Date: "NOV 2026",
        cert3Meta: "Declaração de Conclusão · 4h",
        cert4Date: "NOV 2026",
        cert4Meta: "Declaração de Conclusão · 4h",
        cert5Date: "OUT 2026",
        cert5Meta: "Stéfano Carnevalli · 2h",
        cert6Date: "OUT 2026",
        cert6Meta: "Felipe Mafra · 5,5h",
        cert7Date: "SET 2026",
        cert7Meta: "365 Careers · 5h",

        // Sobre Mim
        aboutTitle: "Analista de Dados Júnior & Bacharel em Ciência da Computação",
        aboutText1: "Analista de Dados Júnior com experiência prática em SQL, Power BI, Python e R, atuando na transformação de dados em análises, dashboards e insights para apoiar decisões de negócio. Minha formação em Ciência da Computação pela UNINOVE, somada à experiência em TI, me dá uma visão técnica sobre infraestrutura, automação, integração de sistemas e qualidade da informação.",
        aboutText2: "Atualmente atuo como Analista de T.I., trabalhando com suporte, hardware, infraestrutura e integração de sistemas, enquanto aplico análise de dados e automação para identificar padrões, organizar informações e melhorar processos. Em projetos de Data Analytics, já trabalhei com bases de 12 mil+ registros e desenvolvi um dashboard no Power BI que consolida 4 dimensões de negócio em uma única interface, reduzindo de horas para segundos o tempo de consolidação de relatórios.",
        aboutText3: "Também desenvolvi um modelo preditivo para prever o vencedor de partidas de League of Legends aos 10 minutos de jogo, utilizando engenharia de variáveis, seleção de features e validação do modelo em R e Python, alcançando 89% de acurácia. Meu diferencial é combinar análise de dados com visão de desenvolvimento e TI, e busco oportunidades como Analista de Dados Júnior onde eu possa unir análise, visualização, SQL, programação e visão técnica para resolver problemas de negócio.",
        letsTalk: "Vamos Conversar",

        // Contato
        email: "Email",
        sendEmail: "Enviar Email",

        // Footer
        copyright: "© 2026 Igor Alexandre. Todos os direitos reservados.",

        // Modal & A11y
        technologiesUsed: "Tecnologias Utilizadas",
        myResponsibilities: "Minhas Responsabilidades",
        viewDemo: "Ver Demo",
        viewCode: "Ver Repositório",
        viewDashboard: "Ver Dashboard",
        demoSoon: "Demo em Breve",
        closeModalLabel: "Fechar modal",
        openMenuLabel: "Abrir menu de navegação",
        closeMenuLabel: "Fechar menu de navegação",
        switchLangLabel: "Mudar idioma. Idioma atual:"
    },

    en: {
        skipToContent: "Skip to content",
        loadingProfile: "LOADING PROFILE...",
        loadingReady: "READY!",
        loadingSkip: "CLICK OR ESC TO SKIP",

        // Navigation
        home: "Home",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        certificates: "Certificates",
        about: "About",
        contact: "Contact",

        // Hero Section
        heroTitle: "Igor <span class='highlight'>Alexandre</span>",
        heroSubtitle: "Junior Data Analyst",
        heroDescription: "I turn data into analyses, dashboards and insights using SQL, Power BI, Python and R. My background in Computer Science and IT experience give me a technical view of infrastructure, automation and data quality.",
        viewProjects: "View Projects",
        contactMe: "Contact Me",

        // Section Titles
        sectionSkills: "Skills",
        sectionProjects: "Projects",
        sectionExperience: "Professional Experience",
        sectionCertificates: "Certificates",
        sectionAbout: "About Me",
        sectionContact: "Contact",

        // Projects
        project1Title: "League of Legends Early Game Data Analysis",
        project1Desc: "Data Analytics project investigating which factors in the first 10 minutes of ranked matches most influence victory, combining data cleaning in R, validation with SQL and an interactive Power BI dashboard.",

        project2Title: "Esports Predictive Analysis - LoL Win Prediction",
        project2Desc: "Machine Learning model that predicts the winner of Challenger-tier League of Legends matches using the first 10 minutes of game data, measuring the \"snowball\" effect in the early game with 89% accuracy.",

        project3Title: "Churn Prediction — Telco Customer Dataset",
        project3Desc: "Building a classification model to identify customers at risk of churn, prioritizing recall over precision — the business logic adopted was that missing a customer who is going to cancel (false negative) is more costly than offering a retention action to someone who would not have canceled anyway (false positive).",

        project4Title: "Lumi - AI-Powered Resume Analysis Platform",
        project4Desc: "Development of a website for automated resume analysis with Gemini AI integration to provide intelligent feedback on job applications.",

        project5Title: "Predictive Modeling for Agriculture",
        project5Desc: "Machine Learning project using 2,200 soil samples (N, P, K and pH) and Multinomial Logistic Regression to predict the optimal crop and identify Potassium (K) as the strongest single predictive feature (weighted F1-score: 0.239).",

        // Project Links
        videoPresentation: "Presentation Video",
        demo: "Demo",
        code: "Repository",
        repoSoon: "Repository Coming Soon",

        // Experience
        exp1Date: "APR 2025 – PRESENT",
        exp1Title: "IT Analyst",
        exp1Desc1: "Technical support for systems and IT infrastructure",
        exp1Desc2: "Assistance in resolving hardware and software related issues",
        exp1Desc3: "Preventive and corrective equipment maintenance",
        exp2Date: "SEP 2024 – DEC 2024",
        exp2Title: "Cashier",
        exp2Desc1: "Customer service at the cashier, ensuring accuracy and efficiency in transactions",
        exp3Date: "2023 – PRESENT",
        exp3Title: "Freelancer",
        exp3Subtitle: "Website Production",
        exp3Desc1: "Development of custom websites, including planning, responsive design and implementation",
        exp3Desc2: "Experience in project management and delivery of customized digital solutions for regional clients",

        // Certificates
        verifyCertificate: "Verify",
        cert1Date: "DEC 2026",
        cert1Meta: "Course Certificate · Google Career Certificates",
        cert2Date: "NOV 2026",
        cert2Meta: "Statement of Accomplishment · 4h",
        cert3Date: "NOV 2026",
        cert3Meta: "Statement of Accomplishment · 4h",
        cert4Date: "NOV 2026",
        cert4Meta: "Statement of Accomplishment · 4h",
        cert5Date: "OCT 2026",
        cert5Meta: "Stéfano Carnevalli · 2h",
        cert6Date: "OCT 2026",
        cert6Meta: "Felipe Mafra · 5.5h",
        cert7Date: "SEP 2026",
        cert7Meta: "365 Careers · 5h",

        // About Me
        aboutTitle: "Junior Data Analyst & Computer Science Graduate",
        aboutText1: "I'm a Junior Data Analyst with hands-on experience in SQL, Power BI, Python and R, turning data into analyses, dashboards and insights that support business decisions. My background in Computer Science (UNINOVE), combined with IT experience, gives me a technical view of infrastructure, automation, systems integration and data quality.",
        aboutText2: "I currently work as an IT Analyst, handling support, hardware, infrastructure and systems integration, while applying data analysis and automation to spot patterns, organize information and improve processes. In Data Analytics projects, I've worked with datasets of 12,000+ records and built a Power BI dashboard consolidating 4 business dimensions into a single interface, cutting report consolidation time from hours to seconds.",
        aboutText3: "I also built a predictive model to forecast the winner of League of Legends matches at the 10-minute mark, using feature engineering, feature selection and model validation in R and Python, reaching 89% accuracy. My edge is combining data analysis with a development and IT mindset — I'm looking for Junior Data Analyst opportunities where I can bring together analysis, visualization, SQL, programming and technical insight to solve business problems.",
        letsTalk: "Let's Talk",

        // Contact
        email: "Email",
        sendEmail: "Send Email",

        // Footer
        copyright: "© 2026 Igor Alexandre. All rights reserved.",

        // Modal & A11y
        technologiesUsed: "Technologies Used",
        myResponsibilities: "My Responsibilities",
        viewDemo: "View Demo",
        viewCode: "View Repository",
        viewDashboard: "View Dashboard",
        demoSoon: "Demo Coming Soon",
        closeModalLabel: "Close modal",
        openMenuLabel: "Open navigation menu",
        closeMenuLabel: "Close navigation menu",
        switchLangLabel: "Change language. Current language:"
    },

    es: {
        skipToContent: "Saltar al contenido",
        loadingProfile: "CARGANDO PERFIL...",
        loadingReady: "¡LISTO!",
        loadingSkip: "CLIC O ESC PARA SALTAR",

        // Navegación
        home: "Inicio",
        skills: "Habilidades",
        projects: "Proyectos",
        experience: "Experiencia",
        certificates: "Certificados",
        about: "Sobre",
        contact: "Contacto",

        // Hero Section
        heroTitle: "Igor <span class='highlight'>Alexandre</span>",
        heroSubtitle: "Analista de Datos Júnior",
        heroDescription: "Transformo datos en análisis, dashboards e insights utilizando SQL, Power BI, Python y R. Mi formación en Ciencias de la Computación y experiencia en TI me dan una visión técnica sobre infraestructura, automatización y calidad de la información.",
        viewProjects: "Ver Proyectos",
        contactMe: "Contáctame",

        // Títulos de secciones
        sectionSkills: "Habilidades",
        sectionProjects: "Proyectos",
        sectionExperience: "Experiencia Profesional",
        sectionCertificates: "Certificados",
        sectionAbout: "Sobre Mí",
        sectionContact: "Contacto",

        // Proyectos
        project1Title: "Análisis de Datos - League of Legends (Early Game)",
        project1Desc: "Proyecto de Data Analytics que investiga qué factores de los primeros 10 minutos de partidas ranked influyen más en la victoria, combinando limpieza de datos en R, validación con SQL y un dashboard interactivo en Power BI.",

        project2Title: "Análisis Predictivo en eSports - Predicción de Victoria en LoL",
        project2Desc: "Modelo de Machine Learning que predice al ganador de partidas Challenger de League of Legends usando datos de los primeros 10 minutos, midiendo el efecto \"bola de nieve\" en el early game con 89% de precisión.",

        project3Title: "Predicción de Churn — Telco Customer Dataset",
        project3Desc: "Construcción de un modelo de clasificación para identificar clientes con riesgo de churn, priorizando recall sobre precision — la lógica de negocio adoptada fue que dejar escapar a un cliente que va a cancelar (falso negativo) es más costoso que ofrecer una acción de retención a alguien que no iba a cancelar (falso positivo).",

        project4Title: "Lumi - Plataforma de Análisis de Currículos con IA",
        project4Desc: "Desarrollo de un sitio web para el análisis automatizado de currículos con integración de Gemini AI para proporcionar feedback inteligente sobre candidaturas.",

        project5Title: "Modelado Predictivo para Agricultura",
        project5Desc: "Proyecto de Machine Learning con 2.200 muestras de suelo (N, P, K y pH) que utiliza Regresión Logística Multinomial para predecir el cultivo ideal e identificar el Potasio (K) como la variable más determinante (F1-score: 0,239).",

        // Enlaces de proyectos
        videoPresentation: "Video Presentación",
        demo: "Demo",
        code: "Repositorio",
        repoSoon: "Repositorio Próximamente",

        // Experiencia
        exp1Date: "ABR 2025 – ACTUAL",
        exp1Title: "Analista de T.I",
        exp1Desc1: "Soporte técnico a sistemas e infraestructura de TI",
        exp1Desc2: "Apoyo en la resolución de problemas relacionados con hardware y software",
        exp1Desc3: "Mantenimiento preventivo y correctivo de equipos",
        exp2Date: "SEP 2024 – DIC 2024",
        exp2Title: "Cajero",
        exp2Desc1: "Atención al cliente en caja, garantizando precisión y eficiencia en las transacciones",
        exp3Date: "2023 – ACTUAL",
        exp3Title: "Freelancer",
        exp3Subtitle: "Producción de Sitios Web",
        exp3Desc1: "Desarrollo de sitios web personalizados, incluyendo planificación, diseño responsivo e implementación",
        exp3Desc2: "Experiencia en gestión de proyectos y entrega de soluciones digitales a medida para clientes regionales",

        // Certificados
        verifyCertificate: "Verificar",
        cert1Date: "DIC 2026",
        cert1Meta: "Certificado de Curso · Google Career Certificates",
        cert2Date: "NOV 2026",
        cert2Meta: "Constancia de Finalización · 4h",
        cert3Date: "NOV 2026",
        cert3Meta: "Constancia de Finalización · 4h",
        cert4Date: "NOV 2026",
        cert4Meta: "Constancia de Finalización · 4h",
        cert5Date: "OCT 2026",
        cert5Meta: "Stéfano Carnevalli · 2h",
        cert6Date: "OCT 2026",
        cert6Meta: "Felipe Mafra · 5,5h",
        cert7Date: "SEP 2026",
        cert7Meta: "365 Careers · 5h",

        // Sobre Mí
        aboutTitle: "Analista de Datos Júnior & Graduado en Ciencias de la Computación",
        aboutText1: "Soy Analista de Datos Júnior con experiencia práctica en SQL, Power BI, Python y R, transformando datos en análisis, dashboards e insights que apoyan decisiones de negocio. Mi formación en Ciencias de la Computación (UNINOVE), sumada a mi experiencia en TI, me da una visión técnica sobre infraestructura, automatización, integración de sistemas y calidad de la información.",
        aboutText2: "Actualmente trabajo como Analista de TI, encargándome de soporte, hardware, infraestructura e integración de sistemas, mientras aplico análisis de datos y automatización para identificar patrones, organizar información y mejorar procesos. En proyectos de Data Analytics, trabajé con bases de más de 12 mil registros y desarrollé un dashboard en Power BI que consolida 4 dimensiones de negocio en una sola interfaz, reduciendo de horas a segundos el tiempo de consolidación de informes.",
        aboutText3: "También desarrollé un modelo predictivo para anticipar al ganador de partidas de League of Legends a los 10 minutos de juego, utilizando ingeniería de variables, selección de features y validación del modelo en R y Python, alcanzando un 89% de precisión. Mi diferencial es combinar el análisis de datos con una visión de desarrollo y TI; busco oportunidades como Analista de Datos Júnior donde pueda unir análisis, visualización, SQL, programación y visión técnica para resolver problemas de negocio.",
        letsTalk: "Hablemos",

        // Contacto
        email: "Correo",
        sendEmail: "Enviar Correo",

        // Footer
        copyright: "© 2026 Igor Alexandre. Todos los derechos reservados.",

        // Modal & A11y
        technologiesUsed: "Tecnologías Utilizadas",
        myResponsibilities: "Mis Responsabilidades",
        viewDemo: "Ver Demo",
        viewCode: "Ver Repositorio",
        viewDashboard: "Ver Dashboard",
        demoSoon: "Demo Próximamente",
        closeModalLabel: "Cerrar modal",
        openMenuLabel: "Abrir menú de navegación",
        closeMenuLabel: "Cerrar menú de navegación",
        switchLangLabel: "Cambiar idioma. Idioma actual:"
    }
};

// ============================================
// FUNÇÕES DE TRADUÇÃO
// ============================================

const availableLanguages = ['pt', 'en', 'es'];

function getCurrentLanguage() {
    const saved = localStorage.getItem('preferredLanguage');
    return availableLanguages.includes(saved) ? saved : 'pt';
}

function changeLanguage(lang) {
    if (!translations[lang]) {
        lang = 'pt';
    }

    localStorage.setItem('preferredLanguage', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;

    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (dict[key]) {
            element.innerHTML = dict[key];
        }
    });

    const languageText = document.getElementById('languageSwitcherText');
    if (languageText) {
        languageText.textContent = lang.toUpperCase();
    }

    const languageSwitcher = document.getElementById('languageSwitcher');
    if (languageSwitcher) {
        languageSwitcher.setAttribute('aria-label', `${dict.switchLangLabel} ${lang.toUpperCase()}`);
        languageSwitcher.setAttribute('title', `${dict.switchLangLabel} ${lang.toUpperCase()}`);
    }

    if (closeModal) {
        closeModal.setAttribute('aria-label', dict.closeModalLabel);
    }

    updateMenuToggleAccessibility();

    document.title =
        lang === 'pt'
            ? 'Igor Alexandre | Analista de Dados'
            : lang === 'en'
                ? 'Igor Alexandre | Data Analyst'
                : 'Igor Alexandre | Analista de Datos';

    updateModalContent(lang);
}

function updateModalContent(lang) {
    const modalEl = document.getElementById('projectModal');
    if (!modalEl || modalEl.style.display !== 'block') {
        return;
    }

    const language = translations[lang] || translations.pt;
    const project = projectsData[activeProjectId];

    if (project) {
        const projectNumber = Number(activeProjectId);
        modalTitle.textContent = language[`project${projectNumber}Title`] || project.title;
        modalDescription.textContent = language[`project${projectNumber}Desc`] || project.description;

        const responsibilities =
            projectResponsibilitiesTranslations[lang]?.[projectNumber] ||
            project.responsibilities;

        modalResponsibilities.innerHTML = '';
        responsibilities.forEach(responsibility => {
            const item = document.createElement('div');
            const icon = document.createElement('i');
            const text = document.createElement('span');

            item.className = 'responsibility-item';
            icon.className = 'fas fa-check-circle';
            icon.setAttribute('aria-hidden', 'true');
            text.textContent = responsibility;
            item.append(icon, text);
            modalResponsibilities.appendChild(item);
        });
    }

    modalEl.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (language[key]) {
            element.textContent = language[key];
        }
    });
}

function initLanguageSystem() {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    const browserLanguage = navigator.language || navigator.userLanguage || 'pt';
    let initialLanguage = 'pt';

    if (availableLanguages.includes(savedLanguage)) {
        initialLanguage = savedLanguage;
    } else if (browserLanguage.startsWith('en')) {
        initialLanguage = 'en';
    } else if (browserLanguage.startsWith('es')) {
        initialLanguage = 'es';
    }

    changeLanguage(initialLanguage);

    const languageSwitcher = document.getElementById('languageSwitcher');
    if (!languageSwitcher) {
        return;
    }

    languageSwitcher.addEventListener('click', function () {
        const currentLanguage = getCurrentLanguage();
        const currentIndex = availableLanguages.indexOf(currentLanguage);
        const nextIndex = (currentIndex + 1) % availableLanguages.length;
        changeLanguage(availableLanguages[nextIndex]);
    });
}

// ============================================
// DADOS DOS PROJETOS
// ============================================

const projectsData = {
    1: {
        title: "Análise de Dados - League of Legends (Early Game)",
        description: "Projeto de Data Analytics que investiga quais fatores dos primeiros 10 minutos de partidas ranked de League of Legends mais influenciam a vitória, combinando tratamento de dados em R, validação com SQL e um dashboard interativo no Power BI.",
        technologies: ["R", "SQL", "Power BI", "Data Analytics"],
        responsibilities: [
            "Tratamento e limpeza de uma base com mais de 9,9 mil partidas usando R",
            "Criação de variáveis derivadas (diferença de ouro, kills e objetivos)",
            "Validação e consultas aos dados com SQL",
            "Desenvolvimento de dashboard interativo no Power BI consolidando 4 dimensões de negócio",
            "Identificação de insights: vantagem de ouro e controle de objetivos como principais fatores de vitória"
        ],
        demo: "assets/mockups/lol-dashboard.png",
        code: "https://github.com/alexandregg1/lol-data-analysis-early-game"
    },
    2: {
        title: "Análise Preditiva em eSports - Previsão de Vitória em LoL",
        description: "Modelo de Machine Learning que prevê o vencedor de partidas de League of Legends do cenário Challenger com base em dados dos primeiros 10 minutos, medindo o efeito \"bola de neve\" (snowball) no early game.",
        technologies: ["Python", "XGBoost", "R", "Riot API", "Machine Learning"],
        responsibilities: [
            "Extração de dados de partidas Challenger via Riot API (Match-V5) com Python",
            "Tratamento e engenharia de features em R (remoção de outliers, criação de gold_diff, dragon_diff, etc.)",
            "Treinamento e regularização de um classificador XGBoost em Python",
            "Validação do modelo com split temporal (treino/validação/teste), atingindo 89,1% de acurácia no teste",
            "Análise de importância de features para interpretar os resultados do modelo"
        ],
        demo: "assets/mockups/esports-predictivo.png",
        code: "https://github.com/alexandregg1/esports-predictive-analysis"
    },
    3: {
        title: "Previsão de Churn — Telco Customer Dataset",
        description: "Projeto de Machine Learning aplicado a um problema de negócio real: prever quais clientes de uma empresa de telecomunicações têm maior risco de cancelar o serviço (churn), usando o dataset Telco Customer Churn do Kaggle.",
        technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "Machine Learning"],
        responsibilities: [
            "Extração e tratamento de dados do dataset Telco Customer Churn",
            "Desenvolvimento de um modelo classificatório para prever churn",
            "Análise de resultados e interpretação dos insights"
        ],
        demo: "assets/mockups/01_distribuicao_churn.png",
        code: "https://github.com/alexandregg1/Churn-Analysis-Project"
    },
    4: {
        title: "Lumi - Plataforma de Análise de Currículos com IA",
        description: "Desenvolvimento de um site para análise automatizada de currículos com integração da Gemini AI para fornecer feedback inteligente sobre candidaturas.",
        technologies: ["HTML", "CSS", "JavaScript", "C#", "Gemini AI API"],
        responsibilities: [
            "Desenvolvimento do front-end responsivo com HTML, CSS e JavaScript"
        ],
        demo: "https://www.youtube.com/watch?v=1DIdJb87a-A",
        code: "https://github.com/SabrynaRodrigues/lumi_project/tree/consumindoAPI"
    },
    5: {
        title: "Modelagem Preditiva para Agricultura",
        description: "Projeto de Machine Learning (DataCamp) aplicado à agricultura de precisão para prever a cultura ideal com base em 2.200 amostras de solo e selecionar a métrica de maior impacto preditivo.",
        technologies: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
        responsibilities: [
            "Exploração de 2.200 registros de métricas do solo (N, P, K e pH) e verificação de valores ausentes",
            "Divisão estratificada de treino e teste (80/20) e treinamento de modelos de Regressão Logística Multinomial por variável",
            "Avaliação comparativa via F1-score ponderado (weighted) para classificar múltiplas culturas",
            "Identificação do Potássio (K) como a melhor variável individual (F1 = 0,239), ajudando a priorizar análises de solo de menor custo"
        ],
        demo: "assets/mockups/agriculture-f1.svg",
        code: "https://github.com/alexandregg1/Project-Predictive-Modeling-for-Agriculture---DataCamp"
    }
};

const projectResponsibilitiesTranslations = {
    pt: {
        1: projectsData[1].responsibilities,
        2: projectsData[2].responsibilities,
        3: projectsData[3].responsibilities,
        4: projectsData[4].responsibilities,
        5: projectsData[5].responsibilities
    },
    en: {
        1: [
            "Cleaned and prepared a dataset of more than 9,900 matches using R",
            "Created derived variables (gold, kill and objective differences)",
            "Validated and queried the data with SQL",
            "Built an interactive Power BI dashboard consolidating four business dimensions",
            "Identified gold advantage and objective control as the main factors behind wins"
        ],
        2: [
            "Extracted Challenger match data through the Riot API (Match-V5) using Python",
            "Cleaned data and engineered features in R, including outlier removal and gold_diff and dragon_diff creation",
            "Trained and regularized an XGBoost classifier in Python",
            "Validated the model with a time-based train/validation/test split, reaching 89.1% test accuracy",
            "Analyzed feature importance to interpret the model results"
        ],
        3: [
            "Extracted and prepared data from the Telco Customer Churn dataset",
            "Developed a classification model to predict churn",
            "Analyzed the results and interpreted the findings"
        ],
        4: [
            "Built the responsive front end using HTML, CSS and JavaScript"
        ],
        5: [
            "Explored 2,200 soil measurement records (N, P, K and pH) and checked for missing values",
            "Split the dataset into train/test sets (80/20) and trained Multinomial Logistic Regression models per feature",
            "Evaluated multiclass crop classification performance using weighted F1-score",
            "Identified Potassium (K) as the strongest single predictor (F1 = 0.239), helping farmers prioritize soil testing budgets"
        ]
    },
    es: {
        1: [
            "Preparación y limpieza en R de una base con más de 9.900 partidas",
            "Creación de variables derivadas (diferencias de oro, asesinatos y objetivos)",
            "Validación y consultas de datos con SQL",
            "Desarrollo de un dashboard interactivo en Power BI que consolida cuatro dimensiones de negocio",
            "Identificación de insights: la ventaja de oro y el control de objetivos son factores clave de victoria"
        ],
        2: [
            "Extracción de datos de partidas Challenger mediante la API de Riot (Match-V5) con Python",
            "Limpieza de datos e ingeniería de variables en R, incluida la eliminación de valores atípicos y la creación de gold_diff y dragon_diff",
            "Entrenamiento y regularización de un clasificador XGBoost en Python",
            "Validación del modelo con una división temporal de entrenamiento, validación y prueba, alcanzando un 89,1% de precisión en la prueba",
            "Análisis de la importancia de las variables para interpretar los resultados del modelo"
        ],
        3: [
            "Extracción y preparación de datos del dataset Telco Customer Churn",
            "Desarrollo de un modelo de clasificación para predecir churn",
            "Análisis de resultados e interpretación de los hallazgos"
        ],
        4: [
            "Desarrollo del front-end responsivo con HTML, CSS y JavaScript"
        ],
        5: [
            "Exploración de 2.200 registros de métricas del suelo (N, P, K y pH) y verificación de valores faltantes",
            "División de datos en entrenamiento y prueba (80/20) y entrenamiento de modelos de Regresión Logística Multinomial por variable",
            "Evaluación comparativa de clasificación multiclase mediante F1-score ponderado",
            "Identificación del Potasio (K) como la mejor variable predictiva individual (F1 = 0,239) para optimizar costos de análisis de suelo"
        ]
    }
};

// ============================================
// DADOS DAS TECNOLOGIAS (DATA ANALYTICS & DEV)
// ============================================

const technologies = [
    { name: "SQL", icon: "fas fa-database", level: "PostgreSQL · Oracle" },
    { name: "Power BI", icon: "fas fa-chart-bar", level: "Dashboards · DAX" },
    { name: "Python", icon: "fab fa-python", level: "Analytics · ML" },
    { name: "R", icon: "fas fa-chart-line", level: "Estatística · EDA" },
    { name: "PySpark", icon: "fas fa-bolt", level: "Big Data" },
    { name: "Pandas", icon: "fas fa-table", level: "ETL · Wrangling" },
    { name: "Scikit-learn", icon: "fas fa-brain", level: "Machine Learning" },
    { name: "Git", icon: "fab fa-git-alt", level: "Versionamento" },
    { name: "HTML & CSS", icon: "fas fa-code", level: "Web · Front-end" }
];

// ============================================
// ELEMENTOS DO MODAL E NAVEGAÇÃO
// ============================================

const modal = document.getElementById('projectModal');
const closeModal = document.querySelector('.close-modal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTech = document.getElementById('modalTech');
const modalResponsibilities = document.getElementById('modalResponsibilities');
const modalDemo = document.getElementById('modalDemo');
const modalCode = document.getElementById('modalCode');
const menuToggle = document.getElementById('menuToggle');
const navbar = document.getElementById('primaryNav');

let activeProjectId = null;
let lastFocusedElement = null;

// ============================================
// CARROSSEL INFINITO
// ============================================

function initInfiniteCarousel() {
    const carousel = document.getElementById('skillsCarousel');
    if (!carousel) {
        return;
    }

    carousel.innerHTML = '';

    for (let copy = 0; copy < 3; copy++) {
        technologies.forEach(tech => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';

            if (copy > 0) {
                skillItem.setAttribute('data-clone', 'true');
                skillItem.setAttribute('aria-hidden', 'true');
            }

            skillItem.innerHTML = `
                <div class="skill-icon" aria-hidden="true">
                    <i class="${tech.icon}"></i>
                </div>
                <div class="skill-name">${tech.name}</div>
                <div class="skill-level">${tech.level}</div>
            `;

            carousel.appendChild(skillItem);
        });
    }
}

// ============================================
// MODAL DO PROJETO (ACESSÍVEL VIA TECLADO)
// ============================================

const githubPagesRegex = /^https?:\/\/[a-zA-Z0-9-]+\.github\.io(\/[A-Za-z0-9._-]+)*\/?$/;

function openProjectModal(projectId, opener) {
    const project = projectsData[projectId];
    if (!project || !modal) {
        return;
    }

    activeProjectId = projectId;
    lastFocusedElement = opener || document.activeElement;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalTech.innerHTML = '';
    project.technologies.forEach(tech => {
        const techTag = document.createElement('span');
        techTag.className = 'tech-tag';
        techTag.textContent = tech;
        modalTech.appendChild(techTag);
    });

    modalDemo.classList.remove('is-disabled');
    modalDemo.onclick = null;
    modalDemo.rel = 'noopener noreferrer';

    if (project.demo === "##" || project.demo === "#" || !project.demo) {
        modalDemo.innerHTML = '<i class="fas fa-clock" aria-hidden="true"></i> <span data-i18n="demoSoon">Demo em Breve</span>';
        modalDemo.classList.add('is-disabled');
        modalDemo.removeAttribute('href');
        modalDemo.setAttribute('aria-disabled', 'true');
    } else if (githubPagesRegex.test(project.demo)) {
        modalDemo.href = project.demo;
        modalDemo.target = "_blank";
        modalDemo.removeAttribute('aria-disabled');
        modalDemo.innerHTML = '<i class="fas fa-external-link-alt" aria-hidden="true"></i> <span data-i18n="viewDemo">Ver Demo</span>';
    } else if (project.demo.includes("youtube.com") || project.demo.includes("youtu.be")) {
        modalDemo.href = project.demo;
        modalDemo.target = "_blank";
        modalDemo.removeAttribute('aria-disabled');
        modalDemo.innerHTML = '<i class="fab fa-youtube" aria-hidden="true"></i> <span data-i18n="videoPresentation">Ver Vídeo</span>';
    } else if (/\.(png|jpe?g|webp|svg)$/i.test(project.demo)) {
        modalDemo.href = project.demo;
        modalDemo.target = "_blank";
        modalDemo.removeAttribute('aria-disabled');
        modalDemo.innerHTML = '<i class="fas fa-chart-column" aria-hidden="true"></i> <span data-i18n="viewDashboard">Ver Dashboard</span>';
    }

    modalCode.classList.remove('is-disabled');
    if (project.code) {
        modalCode.href = project.code;
        modalCode.target = "_blank";
        modalCode.rel = "noopener noreferrer";
        modalCode.removeAttribute('aria-disabled');
        modalCode.innerHTML = '<i class="fab fa-github" aria-hidden="true"></i> <span data-i18n="viewCode">Ver Repositório</span>';
    } else {
        modalCode.removeAttribute('href');
        modalCode.classList.add('is-disabled');
        modalCode.setAttribute('aria-disabled', 'true');
        modalCode.innerHTML = '<i class="fas fa-clock" aria-hidden="true"></i> <span data-i18n="repoSoon">Repositório em Breve</span>';
    }

    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    updateModalContent(getCurrentLanguage());

    if (closeModal) {
        closeModal.focus();
    }
}

function closeProjectModal() {
    if (!modal || modal.style.display !== 'block') {
        return;
    }

    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
}

function getFocusableElements(container) {
    return Array.from(
        container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(el => el.offsetParent !== null);
}

document.querySelectorAll('.project-card').forEach(card => {
    card.querySelectorAll('.project-links a').forEach(link => {
        link.addEventListener('click', e => {
            e.stopPropagation();
        });
    });

    card.addEventListener('click', () => {
        openProjectModal(card.getAttribute('data-project'), card);
    });

    card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            if (e.target.closest('a')) {
                return;
            }
            e.preventDefault();
            openProjectModal(card.getAttribute('data-project'), card);
        }
    });
});

if (closeModal) {
    closeModal.addEventListener('click', closeProjectModal);
}

window.addEventListener('click', e => {
    if (modal && e.target === modal) {
        closeProjectModal();
    }
});

document.addEventListener('keydown', e => {
    if (modal && modal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeProjectModal();
            return;
        }

        if (e.key === 'Tab') {
            const focusables = getFocusableElements(modal);
            if (focusables.length === 0) {
                return;
            }

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
        return;
    }

    if (e.key === 'Escape' && navbar && navbar.classList.contains('active')) {
        navbar.classList.remove('active');
        updateMenuToggleAccessibility();
        if (menuToggle) {
            menuToggle.focus();
        }
    }
});

// ============================================
// MENU MOBILE & SCROLL-SPY
// ============================================

function updateMenuToggleAccessibility() {
    if (!menuToggle || !navbar) {
        return;
    }

    const isOpen = navbar.classList.contains('active');
    const dict = translations[getCurrentLanguage()] || translations.pt;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? dict.closeMenuLabel : dict.openMenuLabel);
}

if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        updateMenuToggleAccessibility();
    });
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992 && navbar) {
            navbar.classList.remove('active');
            updateMenuToggleAccessibility();
        }

        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        link.classList.add('active');
    });
});

function initScrollSpy() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (!('IntersectionObserver' in window) || sections.length === 0) {
        return;
    }

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
                    });
                }
            });
        },
        { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach(section => observer.observe(section));
}

// ============================================
// ROLAGEM SUAVE (RESPEITANDO REDUCED MOTION)
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') {
            return;
        }

        const targetElement = document.querySelector(targetId);
        if (!targetElement) {
            return;
        }

        e.preventDefault();
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
            top: targetElement.offsetTop - 40,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
    });
});

// ============================================
// PARTÍCULAS (CONDICIONAL A REDUCED MOTION)
// ============================================

function initParticles() {
    if (typeof particlesJS !== 'function') {
        return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    particlesJS('particles-js', {
        particles: {
            number: {
                value: 60,
                density: { enable: true, value_area: 900 }
            },
            color: { value: "#9678b6" },
            shape: {
                type: "circle",
                stroke: { width: 0, color: "#000000" }
            },
            opacity: {
                value: 0.45,
                random: true,
                anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
            },
            size: {
                value: 3,
                random: true,
                anim: { enable: true, speed: 2, size_min: 0.5, sync: false }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#8ac6d1",
                opacity: 0.3,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: false, mode: "push" },
                resize: true
            },
            modes: {
                grab: { distance: 140, line_linked: { opacity: 0.8 } }
            }
        },
        retina_detect: true
    });
}

// ============================================
// TELA DE LOADING RETRO
// ============================================

function initRetroLoader() {
    const loader = document.getElementById('retroLoader');
    const progressEl = document.getElementById('loaderProgress');
    const percentEl = document.getElementById('loaderPercent');
    const statusEl = document.getElementById('loaderStatus');

    if (!loader) {
        return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        loader.style.display = 'none';
        loader.setAttribute('aria-hidden', 'true');
        return;
    }

    let finished = false;
    const timers = [];

    const finishLoader = () => {
        if (finished) {
            return;
        }
        finished = true;
        timers.forEach(clearTimeout);
        loader.classList.add('is-hidden');
        loader.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 260);
    };

    document.body.style.overflow = 'hidden';

    const steps = [
        { pct: 25, delay: 550 },
        { pct: 55, delay: 1350 },
        { pct: 85, delay: 2200 },
        { pct: 100, delay: 2850 }
    ];

    steps.forEach(step => {
        const timerId = setTimeout(() => {
            if (finished) {
                return;
            }
            if (progressEl) {
                progressEl.style.width = `${step.pct}%`;
            }
            if (percentEl) {
                percentEl.textContent = `${step.pct}%`;
            }
            if (step.pct === 100 && statusEl) {
                const dict = translations[getCurrentLanguage()] || translations.pt;
                statusEl.textContent = dict.loadingReady;
            }
        }, step.delay);
        timers.push(timerId);
    });

    timers.push(setTimeout(finishLoader, 3280));

    loader.addEventListener('click', finishLoader, { once: true });
    document.addEventListener('keydown', function onKey(e) {
        if (e.key === 'Escape') {
            finishLoader();
            document.removeEventListener('keydown', onKey);
        }
    });
}

// ============================================
// INICIALIZAÇÃO GERAL
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initLanguageSystem();
    initRetroLoader();
    initInfiniteCarousel();
    initScrollSpy();
    initParticles();
});
