window.PORTFOLIO = {
  projects: [
    {
      id: "sailboat-sim",
      featured: true,
      categories: ["ai", "cv"],
      title: { en: "Sailboat Simulator", pt: "Simulador de Veleiro" },
      summary: {
        en: "Interactive 3D autonomous sailboat simulation, with the public HR-C repository for mapless obstacle avoidance using planner-guided hierarchical reinforcement learning.",
        pt: "Simulação 3D interativa de veleiro autônomo, com o repositório público HR-C para desvio de obstáculos sem mapa usando aprendizado por reforço hierárquico guiado por planejador."
      },
      tags: ["Reinforcement Learning", "ROS / Gazebo", "Python"],
      links: [
        { href: "https://hrc-sailboat-hitl.apps.grok.bot", label: "live" },
        { href: "https://github.com/andrepaulodantas/hrc-autonomous-sailboat", label: "github" }
      ]
    },
    {
      id: "mlops-platform",
      categories: ["mlops"],
      title: { en: "MLOps Production Platform", pt: "Plataforma MLOps de Produção" },
      summary: {
        en: "End-to-end production MLOps platform with FastAPI inference, MLflow, DVC, Docker, Kubernetes, and observability.",
        pt: "Plataforma MLOps de produção ponta a ponta com inferência FastAPI, MLflow, DVC, Docker, Kubernetes e observabilidade."
      },
      tags: ["FastAPI", "MLflow", "DVC", "Docker"],
      links: [{ href: "https://github.com/andrepaulodantas/mlops-platform", label: "github" }]
    },
    {
      id: "tokenpress",
      categories: ["ai", "full"],
      title: { en: "TokenPress — LLM Compression Studio", pt: "TokenPress — Estúdio de Compressão de LLM" },
      summary: {
        en: "Interactive LLM token, text, and image compression benchmark studio with a FastAPI backend and Next.js interface.",
        pt: "Estúdio interativo de benchmarks de compressão de tokens, texto e imagens para LLM, com backend FastAPI e interface Next.js."
      },
      tags: ["LLM", "FastAPI", "Next.js"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-llm-compression", label: "github" }]
    },
    {
      id: "k8s",
      categories: ["mlops"],
      title: { en: "Kubernetes Topology & HPA Platform", pt: "Plataforma de Topologia Kubernetes e HPA" },
      summary: {
        en: "Kubernetes cluster topology, HPA autoscaling, and rollout platform built with Python/FastAPI and Next.js.",
        pt: "Plataforma de topologia de cluster Kubernetes, autoscaling HPA e rollout, construída com Python/FastAPI e Next.js."
      },
      tags: ["Kubernetes", "FastAPI", "Next.js"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-kubernetes", label: "github" }]
    },
    {
      id: "mlops-registry",
      categories: ["mlops"],
      title: { en: "MLOps Model Registry & Drift Monitor", pt: "Registro de Modelos MLOps e Monitor de Drift" },
      summary: {
        en: "Model registry, experiment tracker, and drift monitor implemented with Python/FastAPI and Next.js.",
        pt: "Registro de modelos, rastreador de experimentos e monitor de drift implementados com Python/FastAPI e Next.js."
      },
      tags: ["MLflow", "Drift", "FastAPI"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-mlops", label: "github" }]
    },
    {
      id: "mot",
      categories: ["cv"],
      title: { en: "Real-Time Multi-Object Tracking & Scene Analytics", pt: "Rastreamento Multiobjeto em Tempo Real e Análise de Cena" },
      summary: {
        en: "Computer vision MOT and scene analytics with a Python/FastAPI service and Next.js interface.",
        pt: "MOT de visão computacional e análise de cena com serviço Python/FastAPI e interface Next.js."
      },
      tags: ["MOT", "Computer Vision", "Next.js"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-computer-vision-tracking", label: "github" }]
    },
    {
      id: "yolo",
      categories: ["cv"],
      title: { en: "Computer Vision YOLO Web Demo", pt: "Demo Web de Visão Computacional com YOLO" },
      summary: {
        en: "Computer vision web demo using Python, YOLO, and a Next.js UI.",
        pt: "Demo web de visão computacional com Python, YOLO e interface Next.js."
      },
      tags: ["YOLO", "Python", "Next.js"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-visao-computacional", label: "github" }]
    },
    {
      id: "rag",
      categories: ["ai", "full"],
      title: { en: "LLM RAG Chatbot", pt: "Chatbot LLM com RAG" },
      summary: {
        en: "LLM chatbot built with Next.js and Python FastAPI, including retrieval-augmented generation.",
        pt: "Chatbot com LLM construído em Next.js e Python FastAPI, incluindo geração aumentada por recuperação."
      },
      tags: ["RAG", "FastAPI", "Next.js"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-chatbot-ia", label: "github" }]
    },
    {
      id: "dashboard",
      categories: ["full"],
      title: { en: "Data Pipeline & Analytics Dashboard", pt: "Pipeline de Dados e Dashboard Analítico" },
      summary: {
        en: "Python data pipeline with a Next.js dashboard for charts and exploratory analysis.",
        pt: "Pipeline de dados em Python com dashboard Next.js para gráficos e análise exploratória."
      },
      tags: ["Python", "ETL", "Next.js"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-dashboard-dados", label: "github" }]
    },
    {
      id: "fastapi-react",
      categories: ["full"],
      title: { en: "FastAPI + React/Next.js REST Platform", pt: "Plataforma REST FastAPI + React/Next.js" },
      summary: {
        en: "REST API in Python FastAPI with a React/Next.js frontend.",
        pt: "API REST em Python FastAPI com frontend React/Next.js."
      },
      tags: ["FastAPI", "React", "REST"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-api-fastapi-react", label: "github" }]
    },
    {
      id: "node-api",
      categories: ["full"],
      title: { en: "Node.js + TypeScript REST API", pt: "API REST Node.js + TypeScript" },
      summary: {
        en: "Node.js and TypeScript REST API with automated tests and Swagger documentation.",
        pt: "API REST em Node.js e TypeScript com testes automatizados e documentação Swagger."
      },
      tags: ["Node.js", "TypeScript", "Swagger"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-node-typescript-api", label: "github" }]
    },
    {
      id: "dsa",
      categories: ["full"],
      title: { en: "Data Structures & Algorithms Visualizer", pt: "Visualizador de Estruturas de Dados e Algoritmos" },
      summary: {
        en: "Interactive visualizer and benchmark suite for data structures and algorithms.",
        pt: "Visualizador interativo e suíte de benchmarks para estruturas de dados e algoritmos."
      },
      tags: ["Algorithms", "FastAPI", "Next.js"],
      links: [{ href: "https://github.com/andrepaulodantas/portfolio-data-structures", label: "github" }]
    },
    {
      id: "boats",
      categories: ["ai"],
      title: { en: "N-BOAT & F-BOAT Autonomous Sailboats", pt: "Veleiros Autônomos N-BOAT e F-BOAT" },
      summary: {
        en: "Hardware, guidance, navigation, and control software for the N-BOAT and F-BOAT autonomous sailboat platforms.",
        pt: "Hardware e software de guiamento, navegação e controle das plataformas de veleiros autônomos N-BOAT e F-BOAT."
      },
      tags: ["Robotics", "C++", "Sailboats"],
      links: [
        { href: "https://github.com/andrepaulodantas/nboat", label: "github" },
        { href: "https://github.com/andrepaulodantas/F-BOAT", label: "github" },
        { href: "http://nboat-documentation.readthedocs.io/en/master/", label: "docs" },
        { href: "https://andrepaulodantas.github.io/F-BOAT/", label: "site" }
      ]
    }
  ],
  publications: [
    {
      year: 2025,
      title: "Yara: An Ocean Virtual Environment for Research and Development of Autonomous Sailing Robots and Other Unmanned Surface Vessels",
      authors: "Vasconcellos, Eduardo Charles; Negreiros, Álvaro Pinto Fernandes; de Araújo, André Paulo Dantas; Guerra, Raphael; Preux, Philippe; dos Santos, Davi Henrique; Gonçalves, Luiz Marcos Garcia; Clua, Esteban Walter Gonzalez",
      venue: "Journal of Intelligent & Robotic Systems, vol. 111, no. 3, art. 78, July 2025",
      doi: "10.1007/s10846-024-02212-1",
      url: "https://doi.org/10.1007/s10846-024-02212-1"
    },
    {
      year: 2025,
      title: "AI-Based Autonomous Sailboat Navigation: A Review",
      authors: "Mankina, Vishali; Araújo, André P. D.; Guerra, Raphael; Clua, Esteban W. G.; Cernicchiaro, Carlo; Gonçalves, Luiz M. G.; Distante, Cosimo",
      venue: "Journal of Field Robotics, vol. 42, no. 8, pp. 4157–4180, June 2025",
      doi: "10.1002/rob.70004",
      url: "https://doi.org/10.1002/rob.70004"
    },
    {
      year: 2025,
      title: "I-BOAT: An Autonomous Sailboat to Monitor the State of the Seas",
      authors: "Mankina, Vishali; Araújo, André P. D.; Argentieri, Arturo; Gonçalves, Luiz Marcos Garcia; Clua, Esteban; Distante, Cosimo",
      venue: "Proceedings of Ital-IA 2025: 5th National Conference on Artificial Intelligence (Thematic Workshops), CEUR Workshop Proceedings, vol. 4121, paper 85, June 2025",
      doi: "",
      url: "https://ceur-ws.org/Vol-4121/Ital-IA_2025_paper_85.pdf"
    },
    {
      year: 2024,
      title: "General System Architecture and COTS Prototyping of an AIoT-Enabled Sailboat for Autonomous Aquatic Ecosystem Monitoring",
      authors: "Araújo, André Paulo Dantas; Daniel, Dickson H. J.; Guerra, Raphael; Brandão, Diego N.; Vasconcellos, Eduardo Charles; Negreiros, Alvaro P. F.; Clua, Esteban W. Gonzalez; Gonçalves, Luiz M. G.; Preux, Philippe",
      venue: "IEEE Internet of Things Journal, 2024",
      doi: "10.1109/JIOT.2023.3324525",
      url: "https://doi.org/10.1109/JIOT.2023.3324525"
    },
    {
      year: 2024,
      title: "Towards an Autonomous Sailboat Navigation Control Architecture",
      authors: "Araújo, André P. D.; Guerra, Raphael; Preux, Philippe; Gonçalves, Luiz M. G.; Distante, Cosimo; Brandão, Diego N.; Mankina, Vishali; Vasconcellos, Eduardo Charles; Clua, Esteban W. G.",
      venue: "2024 Latin American Robotics Symposium (LARS), IEEE, Nov 2024",
      doi: "10.1109/LARS64411.2024.10786450",
      url: "https://doi.org/10.1109/LARS64411.2024.10786450"
    },
    {
      year: 2024,
      title: "A Comparison of DRL with APF and A* with PI Control for Trajectory Planning with Obstacle Avoidance for Sailboat Robots",
      authors: "Araújo, André P. D.; Preux, Philippe; Gonçalves, Luiz M. G.; Cernicchiaro, Carlo; Distante, Cosimo; Brandão, Diego N.; Mankina, Vishali; Vasconcellos, Eduardo Charles; Clua, Esteban W. G.",
      venue: "2024 Latin American Robotics Symposium (LARS), IEEE, Nov 2024",
      doi: "10.1109/LARS64411.2024.10786465",
      url: "https://doi.org/10.1109/LARS64411.2024.10786465"
    },
    {
      year: 2023,
      title: "Reinforcement-learning Robotic Sailboats: Simulator and Preliminary Results",
      authors: "Vasconcellos, Eduardo Charles; Sampaio, Ronald M.; Araújo, André P. D.; Clua, Esteban W. Gonzalez; Preux, Philippe; Guerra, Raphael; Gonçalves, Luiz M. G.; Martí, Luis; Lira, Hernan; Sanchez-Pi, Nayat",
      venue: "NeurIPS 2023 Workshop on Robot Learning: Pretraining, Fine-Tuning, and Generalization with Large Scale Models, Dec 2023, New Orleans, United States",
      doi: "",
      url: "https://www.robot-learning.ml/2023/files/paper11.pdf"
    },
    {
      year: 2023,
      title: "Embarcações de Superfície Autônomas para Monitoramento Ambiental",
      authors: "Clua, Esteban W. G.; Araújo, André P. D. de; Nogueira, D. H.; Salcedo, I. L.; Gonçalves, Luiz M. G.; Vasconcellos, Eduardo Charles",
      venue: "Computação Brasil (SBC), vol. 1, no. 50, pp. 30–33, July 2023",
      doi: "10.5753/compbr.2023.50.3924",
      url: "https://doi.org/10.5753/compbr.2023.50.3924"
    },
    {
      year: 2023,
      title: "Vision of the Seas: Open Visual Perception Framework for Autonomous Sailing Vessels",
      authors: "Araújo, André P. D.; Chandrasekharan, Ganadev Prajapathy; Clua, Esteban Walter Gonzalez; Preux, Philippe; Vasconcellos, Eduardo Charles; Gonçalves, Luiz Marcos Garcia",
      venue: "2023 30th International Conference on Systems, Signals and Image Processing (IWSSIP), IEEE, June 2023",
      doi: "10.1109/IWSSIP58668.2023.10180295",
      url: "https://doi.org/10.1109/IWSSIP58668.2023.10180295"
    },
    {
      year: 2022,
      title: "Sustainable Solutions for Sea Monitoring With Robotic Sailboats: N-Boat and F-Boat Twins",
      authors: "Negreiros, Alvaro P. F.; Correa, Wanderson S.; Araújo, André P. D.; Santos, Davi H.; Vilas-Boas, João M.; Dias, Daniel H. N.; Clua, Esteban W. G.; Gonçalves, Luiz M. G.",
      venue: "Frontiers in Robotics and AI, April 2022",
      doi: "10.3389/frobt.2022.788212",
      url: "https://doi.org/10.3389/frobt.2022.788212"
    },
    {
      year: 2021,
      title: "Energy Management in Autonomous Vessels Using Restricted Boltzmann Machine",
      authors: "Correa, Wanderson; Araújo, André P. D.; Aguiar, Rodrigo B.; Santos, Davi Henrique; Dias, Daniel; Clua, Esteban W. G.; Gonçalves, Luiz M. G.",
      venue: "2021 Latin American Robotics Symposium (LARS), 2021 Brazilian Symposium on Robotics (SBR), and 2021 Workshop on Robotics in Education (WRE), IEEE, Oct 2021",
      doi: "10.1109/LARS/SBR/WRE54079.2021.9605413",
      url: "https://doi.org/10.1109/LARS/SBR/WRE54079.2021.9605413"
    },
    {
      year: 2021,
      title: "Utilizando HMM para previsão de preço e estratégia de investimento em criptomoedas BitCoin",
      authors: "Silva, Luiz Phillip Q.; de Araújo, André P. D.; Cota, Daniel O. C.; Cota, Gabriel O. C.; Rocha, Antonio A. de A.",
      venue: "Anais do IV Workshop em Blockchain: Teoria, Tecnologias e Aplicações (WBlockchain 2021), SBC, Aug 2021",
      doi: "10.5753/wblockchain.2021.17136",
      url: "https://doi.org/10.5753/wblockchain.2021.17136"
    },
    {
      year: 2016,
      title: "Design and Implementation of a Control System for a Sailboat Robot",
      authors: "Santos, D.; Silva Junior, A. G.; Negreiros, A.; Vilas Boas, J.; Alvarez, J.; Araújo, A.; Aroca, R. V.; Gonçalves, L. M. G.",
      venue: "Robotics, MDPI, vol. 5, no. 1, art. 5, Feb 2016",
      doi: "10.3390/robotics5010005",
      url: "https://doi.org/10.3390/robotics5010005"
    },
    {
      year: 2013,
      title: "N-BOAT: An Autonomous Robotic Sailboat",
      authors: "A. G. S. Júnior; A. P. D. Araújo; M. V. A. Silva; R. V. Aroca; L. M. G. Gonçalves",
      venue: "2013 Latin American Robotics Symposium and Competition, Arequipa, Peru, pp. 24–29, Oct 2013",
      doi: "10.1109/LARS.2013.52",
      url: "https://doi.org/10.1109/LARS.2013.52"
    },
    {
      year: 2013,
      title: "Modelagem e Controle de um Barco Autônomo",
      authors: "A. P. D. Araújo; R. V. Aroca; L. M. G. Gonçalves",
      venue: "2013 Workshop of Graduate and Undergraduate Works on Robotics (WGWR-WUWR), Proceedings of Workshops of LARS 2013, SBC, Arequipa, Peru, Oct 2013",
      doi: "",
      url: ""
    }
  ],
  experience: [
    {
      when: { en: "Oct 2024 – Dec 2026", pt: "Out 2024 – Dez 2026" },
      role: { en: "Full Stack Developer / Computer Vision & AI", pt: "Desenvolvedor Full Stack / Visão Computacional e IA" },
      org: { en: "Vonbraunlabs · Remote, Campinas", pt: "Vonbraunlabs · Remoto, Campinas" },
      bullets: {
        en: [
          "Sentinela railway safety project: real-time computer vision combining LiDAR, radar, and a train-mounted monocular camera, validated in field tests.",
          "Computer vision and artificial intelligence for autonomous vehicle control.",
          "User-centric web applications with Angular and C# / Python, plus Transformer models for natural language processing."
        ],
        pt: [
          "Projeto Sentinela de segurança ferroviária: visão computacional em tempo real combinando LiDAR, radar e câmera monocular embarcada, validada em testes de campo.",
          "Visão computacional e inteligência artificial para controle de veículos autônomos.",
          "Aplicações web centradas no usuário com Angular e C# / Python, além de modelos Transformer para processamento de linguagem natural."
        ]
      }
    },
    {
      when: { en: "Nov 2024 – May 2025", pt: "Nov 2024 – Mai 2025" },
      role: { en: "Visiting Machine Learning Researcher", pt: "Pesquisador Visitante de Aprendizado de Máquina" },
      org: { en: "University of Salento · Lecce, Italy", pt: "Universidade de Salento · Lecce, Itália" },
      bullets: {
        en: [
          "Research in machine learning, reinforcement learning, transfer learning, and robotics.",
          "Models for autonomous navigation and complex data analysis, with results published in peer-reviewed venues."
        ],
        pt: [
          "Pesquisa em aprendizado de máquina, aprendizado por reforço, aprendizado por transferência e robótica.",
          "Modelos para navegação autônoma e análise de dados complexos, com resultados publicados em veículos revisados por pares."
        ]
      }
    },
    {
      when: { en: "Nov 2024 – Mar 2025", pt: "Nov 2024 – Mar 2025" },
      role: { en: "Full Stack Developer", pt: "Desenvolvedor Full Stack" },
      org: { en: "Ursa Science, Inc. · Remote, USA", pt: "Ursa Science, Inc. · Remoto, EUA" },
      bullets: {
        en: [
          "Scalable full-stack web applications with Node.js and Next.js.",
          "RESTful APIs and Agile delivery of new product features."
        ],
        pt: [
          "Aplicações web full stack escaláveis com Node.js e Next.js.",
          "APIs RESTful e entrega ágil de novas funcionalidades."
        ]
      }
    },
    {
      when: { en: "Mar 2024 – Oct 2024", pt: "Mar 2024 – Out 2024" },
      role: { en: "Full Stack Developer & Data Engineer", pt: "Desenvolvedor Full Stack e Engenheiro de Dados" },
      org: { en: "MorningStar · Remote, Rio de Janeiro", pt: "MorningStar · Remoto, Rio de Janeiro" },
      bullets: {
        en: [
          "Full-stack applications with Next.js and Python REST APIs.",
          "Machine learning models, exploratory data analysis, and PySpark ETL pipelines."
        ],
        pt: [
          "Aplicações full stack com Next.js e APIs REST em Python.",
          "Modelos de aprendizado de máquina, análise exploratória de dados e pipelines ETL com PySpark."
        ]
      }
    },
    {
      when: { en: "May 2023 – Jan 2024", pt: "Mai 2023 – Jan 2024" },
      role: { en: "Machine Learning and Computer Vision Researcher", pt: "Pesquisador de Aprendizado de Máquina e Visão Computacional" },
      org: { en: "University of Lille · Lille, France", pt: "Universidade de Lille · Lille, França" },
      bullets: {
        en: [
          "Microservices for training neural networks for interpretation, information extraction, and 3D reconstruction.",
          "Serverless architecture and active learning / AutoML, with Python Flask, Spring Boot, Kafka, Docker, and Kubernetes."
        ],
        pt: [
          "Microsserviços para treinar redes neurais de interpretação, extração de informação e reconstrução 3D.",
          "Arquitetura serverless e active learning / AutoML, com Python Flask, Spring Boot, Kafka, Docker e Kubernetes."
        ]
      }
    },
    {
      when: { en: "May 2015 – May 2023", pt: "Mai 2015 – Mai 2023" },
      role: { en: "System Analyst", pt: "Analista de Sistemas" },
      org: { en: "Brazilian Navy — CASNAV · Rio de Janeiro", pt: "Marinha do Brasil — CASNAV · Rio de Janeiro" },
      bullets: {
        en: [
          "Virtual and constructive simulators for training, analysis, and wargaming in the Modeling and Simulation Division.",
          "Stack included C#, Node.js, Next.js, NestJS, React, Angular, Java, Python, Spring Boot, PostgreSQL, Redis, AWS, Kafka, Docker, and Kubernetes."
        ],
        pt: [
          "Simuladores virtuais e construtivos para treinamento, análise e jogos de guerra na Divisão de Modelagem e Simulação.",
          "Stack com C#, Node.js, Next.js, NestJS, React, Angular, Java, Python, Spring Boot, PostgreSQL, Redis, AWS, Kafka, Docker e Kubernetes."
        ]
      }
    },
    {
      when: { en: "Jun 2012 – Jul 2013", pt: "Jun 2012 – Jul 2013" },
      role: { en: "Scientific Initiation Researcher", pt: "Pesquisador de Iniciação Científica" },
      org: { en: "UFRN — NatalNet Lab · Natal", pt: "UFRN — Laboratório NatalNet · Natal" },
      bullets: {
        en: [
          "Research on mapping using heterogeneous robot teams, developed in C and Java."
        ],
        pt: [
          "Pesquisa em mapeamento com times heterogêneos de robôs, desenvolvida em C e Java."
        ]
      }
    }
  ],
  education: [
    {
      when: "2022 — 2026",
      title: { en: "PhD, Computer Science", pt: "Doutorado, Ciência da Computação" },
      org: { en: "Federal Fluminense University (UFF)", pt: "Universidade Federal Fluminense (UFF)" }
    },
    {
      when: "2019 — 2022",
      title: { en: "MSc, Computer Science", pt: "Mestrado, Ciência da Computação" },
      org: { en: "Federal Fluminense University (UFF)", pt: "Universidade Federal Fluminense (UFF)" }
    },
    {
      when: "2018 — 2019",
      title: { en: "Postgraduate, MIT Network Engineering", pt: "Pós-graduação, Engenharia de Redes MIT" },
      org: { en: "INFNET Institute", pt: "Instituto INFNET" }
    },
    {
      when: "2013 — 2014",
      title: { en: "Postgraduate Specialization in Industrial Process Automation", pt: "Especialização em Automação de Processos Industriais" },
      org: { en: "Federal University of Rio Grande do Norte (UFRN)", pt: "Universidade Federal do Rio Grande do Norte (UFRN)" }
    },
    {
      when: "2009 — 2013",
      title: { en: "BSc, Computer Engineering", pt: "Bacharelado, Engenharia de Computação" },
      org: { en: "Federal University of Rio Grande do Norte (UFRN)", pt: "Universidade Federal do Rio Grande do Norte (UFRN)" }
    }
  ],
  skills: [
    { key: "skills.lang", items: ["Python", "JavaScript", "TypeScript", "Java", "PHP", "C#"] },
    { key: "skills.fw", items: ["FastAPI", "Node.js", "Next.js", "React", "Angular", "NestJS", "SpringBoot", "Drupal", "jQuery", "Bootstrap"] },
    { key: "skills.db", items: ["MySQL", "OpenSearch", "PostgreSQL", "Oracle", "MongoDB"] },
    { key: "skills.ops", items: ["Terraform", "MLflow", "DVC", "Docker", "Kubernetes", "Kafka", "AWS (SageMaker)", "Azure", "GitLab CI/CD", "Jenkins"] },
    { key: "skills.ml", items: ["Machine Learning", "Deep Learning", "Reinforcement Learning", "Computer Vision", "PySpark"] },
    { key: "skills.other", items: ["Git", "Agile Methodologies", "English (Professional)", "Portuguese (Fluent)"] }
  ]
};
