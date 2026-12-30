import agenda from '../assets/usm-agenda.png';
import asistente from '../assets/usm-asistente.png';
import carrera from '../assets/usm-carrera.png';
import moodle from '../assets/usm-moodle.png';
import pantallas from '../assets/usm-pantallas.png';
import predicciones from '../assets/usm-predicciones.png';
import recomendaciones from '../assets/usm-recomendaciones.png';

export type Lang = 'en' | 'es';

const es = {
  title: 'Mathias Pena, Software Engineer',
  description: 'Software Engineer en Uruguay, trabajo remoto. Java, Spring Boot, React, Next.js, cloud e inteligencia artificial aplicada a software de negocio.',
  skip: 'Ir al contenido',
  langs: 'Idioma',
  other: { label: 'English', lang: 'en', path: '' },
  hero: {
    role: 'Software Engineer',
    text: 'Desarrollo sistemas completos, desde la base de datos hasta la pantalla, y me ocupo de que sigan andando después de publicarlos.',
    place: 'Fray Bentos, Uruguay. Trabajo remoto. Inglés C1.', go: 'Ver mi trabajo',
    cv: 'Descargar CV', cvFile: 'Mathias-Pena-CV-es.pdf', mail: 'Escribirme',
  },
  skills: {
    title: 'Qué hago',
    lead: 'Cada línea es un área. Seguilas hacia abajo para ver dónde las usé y dónde las aprendí.',
    areas: [
      ['Backend', 'Servicios con reglas de negocio complejas, permisos por rol e integraciones con pagos y otros sistemas.'],
      ['Datos', 'Modelado, migraciones y consultas, y procesos que corren en segundo plano.'],
      ['Cloud', 'Despliegues automáticos, calidad de código y monitoreo de lo publicado.'],
      ['Frontend', 'Portales y paneles para usar todos los días, en la computadora y en el celular.'],
      ['IA', 'Asistentes integrados en los sistemas con las APIs de los principales modelos, y agentes de código en el desarrollo de todos los días.'],
    ],
  },
  work: {
    title: 'Trabajo',
    jobs: [
      ['Adavance', 'Software Engineer, remoto', 'ene 2026, actualidad', 'Desarrollo full stack en proyectos de distintos rubros, desde el modelo de datos hasta el despliegue y el monitoreo.'],
      ['Codemized', 'Software Engineer, remoto', 'ago 2025 a ene 2026', 'Desarrollo full stack para clientes con Spring Boot y React, con el mismo equipo con el que sigo en Adavance.'],
    ],
    kindsTitle: 'Sistemas en los que trabajé',
    families: ['Gestión', 'Operaciones', 'Ingeniería', 'Clientes', 'IA'],
    move: ['Anteriores', 'Siguientes'],
    across: 'En todos: integraciones con otros sistemas, permisos y auditoría, datos separados por cliente, migraciones e importaciones masivas.',
    kinds: [
      [0, 'kind0', 'Finanzas y administración', 'Contabilidad, presupuesto, tesorería y sueldos en un mismo lugar.', ['Cierre del año paso a paso', 'Cobros masivos calculados con fórmulas', 'Recibos y órdenes de pago']],
      [0, 'card', 'Pagos y cobranzas', 'Desde que se genera una deuda hasta que se cobra.', ['Tres pasarelas de pago y débito automático', 'Conciliación de lo cobrado', 'Planes de pago y seguimiento de atrasos']],
      [0, 'list', 'Trámites y aprobaciones', 'Cada pedido llega al área que corresponde y se sabe en qué está.', ['Tipos de trámite que se configuran', 'Turnos y agenda', 'Avisos en cada paso']],
      [0, 'box', 'Compras y proveedores', 'Del pedido a la elección de la mejor oferta.', ['Registro de proveedores', 'Ofertas con plazo y consultas', 'Historial de cada cambio']],
      [1, 'pin', 'Planificación y seguimiento', 'Recursos, personal y tareas del día, seguidos en vivo.', ['Ubicación en un mapa, con datos de varios proveedores', 'Horas y gastos calculados solos', 'Documentos que se verifican con un QR']],
      [1, 'phone', 'Apps móviles', 'Para quienes trabajan afuera y para el público.', ['Apps Android', 'Ubicación en segundo plano', 'Un producto de consumo con resultados en vivo']],
      [2, 'kind4', 'Monitoreo de aplicaciones', 'Qué está lento, qué falla y desde cuándo.', ['Trazas, errores y registros', 'La experiencia real en el navegador', 'Alertas y disponibilidad']],
      [2, 'build', 'Herramientas para desarrollo', 'Lo que usa un equipo para planificar, probar y publicar.', ['Gestión de proyectos y documentos', 'Editor visual de pipelines', 'Calidad y seguridad del código']],
      [3, 'kind1', 'Portales de autogestión', 'Consultas, trámites y pagos sin ir a una oficina.', ['Facturas, consumos y reclamos', 'Accesos para personas y empresas', 'Pago en línea']],
      [3, 'front', 'Sitios y editores de contenido', 'Sitios públicos que cada equipo actualiza por su cuenta.', ['Editores visuales con vista previa', 'Noticias, mapas y formularios', 'Cuidados para celular y buscadores']],
      [3, 'mega', 'Marketing y experiencia del cliente', 'De escanear un QR a una campaña que se dispara sola.', ['Experiencias interactivas y trivias', 'Email y WhatsApp, con pruebas A/B', 'Cupones, referidos y recorrido de cada visitante']],
      [4, 'ai', 'Asistentes con IA', 'Consultan y operan un sistema conversando.', ['Piden confirmación antes de guardar', 'Buscan en documentos y muestran la fuente', 'Con respuestas evaluadas y costo controlado']],
    ] as [number, string, string, string, string[]][],
  },
  process: {
    title: 'Cómo trabajo',
    lead: 'El recorrido de un cambio, desde que alguien lo pide hasta que se usa.',
    steps: [
      ['plan', 'Entender', 'Qué problema hay, a quién le pasa y cómo se va a saber que quedó resuelto.'],
      ['model', 'Modelar', 'Datos, permisos y reglas antes de la primera pantalla.'],
      ['build', 'Desarrollar', 'Backend y frontend juntos, en cambios chicos que se puedan revisar.'],
      ['test', 'Probar', 'Pruebas automáticas y control de calidad en cada cambio.'],
      ['deploy', 'Publicar', 'Con un pipeline, siempre de la misma manera.'],
      ['watch', 'Monitorear', 'Métricas y errores a la vista, para enterarse antes que el usuario.'],
    ],
  },
  usm: {
    section: 'Proyecto final',
    title: 'USM, la universidad en una sola agenda',
    lead: 'Mi proyecto final de carrera en UTEC, hecho en equipo y aprobado en diciembre de 2026. Reúne las reservas de aulas, el inventario, las carreras, el aula virtual y las estadísticas del campus.',
    archTitle: 'Cómo está armado',
    play: 'Ver el video', stopsLabel: 'Partes del proyecto',
    stops: [
      { icon: 'kind2', name: 'Salones', img: agenda, video: 'usm-reservas', time: '1:21', title: 'Pedir un aula sin mandar un correo', text: 'Clases, eventos y tutorías comparten una sola agenda, así que dos actividades nunca ocupan el mismo salón a la misma hora.', facts: ['Avisa si el horario choca antes de enviar el pedido', 'Muestra qué hay en el aula: mesas, sillas, proyector', 'La aprobación y la entrega de equipos van en el mismo circuito'] },
      { icon: 'star', name: 'Sugerencias', img: recomendaciones, video: '', time: '', title: 'Sugiere, en vez de hacer buscar', text: 'Puntúa cada salón según el historial de la persona, el parecido con los que usa, la disponibilidad, la popularidad y la capacidad.', facts: ['Horarios libres según las costumbres de cada uno', 'Equipos para sumar a la reserva', 'A quién conviene asignarle el pedido, según su carga'] },
      { icon: 'ai', name: 'Asistente de IA', img: asistente, video: 'usm-asistente', time: '1:02', title: 'Se le pregunta como a una persona', text: 'Consulta la agenda real y deja la reserva preparada. No pasa nada hasta que la persona confirma.', facts: ['Trabaja con los permisos de quien pregunta', 'Se le puede dictar por voz', 'Se evalúa con un banco de preguntas de prueba'] },
      { icon: 'chart', name: 'Machine learning', img: predicciones, video: 'usm-predicciones', time: '1:15', title: 'Lo que viene en los próximos 30 días', text: 'Tres modelos estiman la demanda de salones, los faltantes de equipos y las inscripciones del próximo semestre.', facts: ['Prophet y una regresión de Poisson compiten, y queda el que menos se equivoca', 'Cada predicción muestra su rango y su error', 'Un proceso nocturno prepara los datos'] },
      { icon: 'screen', name: 'En el campus', img: pantallas, video: 'usm-pantallas', time: '0:44', title: 'El sistema también está en las paredes', text: 'Una pantalla en la puerta de cada salón muestra qué hay ahora y qué sigue, y se actualiza sola.', facts: ['Cartelera en la entrada, con un QR para anotarse a los eventos', 'Control de asistencia con QR', 'Vista 360° de los salones y etiquetas para los equipos'] },
      { icon: 'node', name: 'Integraciones', img: moodle, video: 'usm-moodle', time: '1:57', title: 'Un solo curso, en los dos lados', text: 'Materiales, tareas, notas y foros se mantienen iguales en USM y en Moodle, se escriban donde se escriban.', facts: ['Se entra a Moodle sin otra contraseña', 'Las reservas confirmadas van a Google Calendar', 'Plugin propio para Moodle'] },
      { icon: 'model', name: 'Mapa de carrera', img: carrera, video: 'usm-carrera', time: '0:52', title: 'Toda la carrera en una pantalla', text: 'Cada estudiante ve qué aprobó, qué puede cursar y qué tiene bloqueado.', facts: ['Explica qué falta para cada materia', 'Calcula cuáles destraban más', 'Veinte planes de estudio cargados'] },
    ],
    demo: 'Los videos usan datos de demostración, y los modelos se entrenaron con datos simulados. Pruebas de punta a punta con Playwright, CI/CD con GitHub Actions y monitoreo con New Relic.',
  },
  edu: {
    title: 'Formación',
    line: [
      ['Licenciatura en Tecnologías de la Información', 'UTEC, 2021 a 2026', 'Desarrollo de software, bases de datos, cloud, ciencia de datos y aplicaciones móviles. Cerró con USM como proyecto final.'],
      ['Bachillerato Tecnológico en Informática', 'UTU, 2018 a 2020', 'Programación, bases de datos, redes y soporte.'],
    ],
    coursesTitle: 'Cursos y certificados',
    courses: [['amazonaws', 'AWS Academy', 'Cloud Foundations'], ['googlecloud', 'Google Cloud', 'Computing Foundations'], ['microsoftazure', 'Microsoft Azure', 'Fundamentos'], ['kubernetes', 'Linux Foundation', 'Introducción a Kubernetes'], ['jenkins', 'Linux Foundation', 'Introducción a Jenkins'], ['ibm', 'IBM', 'Python for Data Science'], ['cisco', 'Cisco', 'Tres cursos de CCNA y Cybersecurity Essentials']],
    sideTitle: 'Proyectos de estudio y personales',
    side: [
      ['card', 'Gestión académica, web y Android', 'Proyecto final de la tecnicatura, en equipo: usuarios, eventos y reclamos de la secretaría.', ['Permisos según el rol', 'App Android conectada por API', 'Base de datos aparte para reportes'], 'Java EE, Kotlin, Oracle', 'Ver la app en GitHub', 'https://github.com/MathiasPena/pft-mobile'],
      ['chart', 'Cinco trabajos de machine learning', 'Desde limpiar los datos hasta comparar modelos.', ['Grupos de programas de TV', 'Demanda de bicicletas y precios de viviendas', 'Notas escolares y casos de hepatitis'], 'Python, scikit-learn, Pandas', 'Ver en GitHub', 'https://github.com/MathiasPena/machine-learning-proyects'],
      ['node', 'Bingo en tiempo real', 'Varias personas juegan la misma partida desde el navegador.', ['Sorteo de bolillas en vivo', 'Un cartón al azar para cada jugador', 'Control del cartón ganador'], 'Java, Spring Boot, WebSockets, MongoDB', 'Ver en GitHub', 'https://github.com/MathiasPena/Bingo-Backend'],
      ['box', 'Tienda online', 'Catálogo con un panel para administrarlo.', ['Alta y edición de productos y usuarios', 'Permisos de administrador y de cliente', 'Sesiones con JWT'], 'Java, Spring Boot, PostgreSQL', 'Ver en GitHub', 'https://github.com/MathiasPena/StoreApp'],
      ['screen', 'Dev Dashboard', 'Un panel propio, de uso diario, para levantar proyectos en la computadora.', ['Detecta cada proyecto y cómo arrancarlo', 'Un puerto distinto para cada base de datos', 'Registros en vivo'], 'Node.js, Docker, WebSockets', '', ''],
    ] as [string, string, string, string[], string, string, string][],
    plot: 'Gráfico de puntos del trabajo de programas de TV, con cada grupo en un color',

  },
  contact: { title: 'Hablemos', text: 'Escribime por un puesto, un proyecto o para preguntarme cómo hice algo de lo que viste.', copy: 'Copiar email', copied: 'Email copiado', photo: 'Retrato de Mathias Pena' },
  code: 'Código de este sitio',
};

const en: typeof es = {
  title: 'Mathias Pena, Software Engineer',
  description: 'Software Engineer in Uruguay, working remotely. Java, Spring Boot, React, Next.js, cloud and AI applied to business software.',
  skip: 'Skip to content',
  langs: 'Language',
  other: { label: 'Español', lang: 'es', path: 'es/' },
  hero: {
    role: 'Software Engineer',
    text: 'I build complete systems, from the database to the screen, and keep them running after they ship.',
    place: 'Fray Bentos, Uruguay. Working remotely. English C1.', go: 'See my work',
    cv: 'Download CV', cvFile: 'Mathias-Pena-CV-en.pdf', mail: 'Email me',
  },
  skills: {
    title: 'What I do',
    lead: 'Each line is an area. Follow them down to see where I have used them and where I learned them.',
    areas: [
      ['Backend', 'Services with complex business rules, role-based permissions and integrations with payments and other systems.'],
      ['Data', 'Modeling, migrations and queries, and jobs that run in the background.'],
      ['Cloud', 'Automated deployments, code quality and monitoring of what is live.'],
      ['Frontend', 'Portals and dashboards for everyday use, on desktop and on mobile.'],
      ['AI', 'Assistants built into the systems through the APIs of the main models, and coding agents in everyday development.'],
    ],
  },
  work: {
    title: 'Work',
    jobs: [
      ['Adavance', 'Software Engineer, remote', 'Jan 2026, present', 'Full stack development on projects across different industries, from the data model to deployment and monitoring.'],
      ['Codemized', 'Software Engineer, remote', 'Aug 2025 to Jan 2026', 'Full stack development for clients with Spring Boot and React, with the same team I now work with at Adavance.'],
    ],
    kindsTitle: "Systems I've worked on",
    families: ['Management', 'Operations', 'Engineering', 'Customers', 'AI'],
    move: ['Previous', 'Next'],
    across: 'In all of them: integrations with other systems, permissions and audit trails, separate data for each client, migrations and bulk imports.',
    kinds: [
      [0, 'kind0', 'Finance and administration', 'Accounting, budget, treasury and payroll in one place.', ['Year-end closing, step by step', 'Bulk billing calculated with formulas', 'Pay slips and payment orders']],
      [0, 'card', 'Payments and collections', 'From the moment a debt is created until it is paid.', ['Three payment gateways and automatic debit', 'Payment reconciliation', 'Payment plans and overdue follow-up']],
      [0, 'list', 'Requests and approvals', 'Every request reaches the right team, and its status is always clear.', ['Configurable request types', 'Appointments and calendar', 'Notifications at each step']],
      [0, 'box', 'Purchasing and suppliers', 'From the request to choosing the best offer.', ['Supplier registry', 'Offers with deadlines and questions', 'A history of every change']],
      [1, 'pin', 'Planning and tracking', 'Resources, staff and daily tasks, followed live.', ['Location on a map, with data from several providers', 'Hours and expenses calculated automatically', 'Documents verified with a QR code']],
      [1, 'phone', 'Mobile apps', 'For people working outside the office and for the public.', ['Android apps', 'Background location', 'A consumer product with live results']],
      [2, 'kind4', 'Application monitoring', 'What is slow, what is failing and since when.', ['Traces, errors and logs', 'Real user experience in the browser', 'Alerts and uptime']],
      [2, 'build', 'Developer tools', 'What a team uses to plan, test and release.', ['Project management and documents', 'Visual pipeline editor', 'Code quality and security']],
      [3, 'kind1', 'Self-service portals', 'Account information, requests and payments without visiting an office.', ['Invoices, usage and claims', 'Access for people and companies', 'Online payments']],
      [3, 'front', 'Websites and content editors', 'Public sites that each team updates on its own.', ['Visual editors with preview', 'News, maps and forms', 'Built for mobile and search engines']],
      [3, 'mega', 'Marketing and customer experience', 'From scanning a QR code to a campaign that triggers on its own.', ['Interactive experiences and trivia', 'Email and WhatsApp, with A/B testing', 'Coupons, referrals and visitor journeys']],
      [4, 'ai', 'AI assistants', 'They look things up and operate a system through conversation.', ['Ask for confirmation before saving', 'Search documents and show the source', 'Evaluated answers and controlled cost']],
    ] as [number, string, string, string, string[]][],
  },
  process: {
    title: 'How I work',
    lead: 'The path of a change, from the moment someone asks for it until people use it.',
    steps: [
      ['plan', 'Understand', 'What the problem is, who has it and how we will know it is solved.'],
      ['model', 'Model', 'Data, permissions and rules before the first screen.'],
      ['build', 'Build', 'Backend and frontend together, in small changes that can be reviewed.'],
      ['test', 'Test', 'Automated tests and quality checks on every change.'],
      ['deploy', 'Ship', 'Through a pipeline, the same way every time.'],
      ['watch', 'Monitor', 'Metrics and errors in plain sight, to find out before users do.'],
    ],
  },
  usm: {
    section: 'Final project',
    title: 'USM, a whole university on one schedule',
    lead: 'My final degree project at UTEC, built as a team and approved in December 2026. It brings together room bookings, inventory, degree programs, the virtual classroom and campus statistics.',
    archTitle: "How it's built",
    play: 'Watch the video', stopsLabel: 'Parts of the project',
    stops: [
      { icon: 'kind2', name: 'Rooms', img: agenda, video: 'usm-reservas', time: '1:21', title: 'Booking a room without sending an email', text: 'Classes, events and tutoring share one schedule, so two activities never take the same room at the same time.', facts: ['Warns about clashes before the request is sent', 'Shows what the room has: tables, chairs, projector', 'Approval and equipment delivery in the same flow'] },
      { icon: 'star', name: 'Recommendations', img: recomendaciones, video: '', time: '', title: 'It suggests, so people search less', text: "Each room gets a score based on the person's history, similarity to the rooms they use, availability, popularity and capacity.", facts: ["Free time slots that match each person's habits", 'Equipment to add to the booking', 'Who should handle the request, based on workload'] },
      { icon: 'ai', name: 'AI assistant', img: asistente, video: 'usm-asistente', time: '1:02', title: 'Ask it like you would ask a person', text: 'It checks the real schedule and gets the booking ready. Nothing happens until the person confirms.', facts: ['Works with the permissions of whoever is asking', 'Accepts voice dictation', 'Evaluated with a bank of test questions'] },
      { icon: 'chart', name: 'Machine learning', img: predicciones, video: 'usm-predicciones', time: '1:15', title: 'What is coming in the next 30 days', text: 'Three models estimate room demand, equipment shortages and enrollment for the next semester.', facts: ['Prophet and a Poisson regression compete, and the one with less error stays', 'Every forecast shows its range and its error', 'A nightly process prepares the data'] },
      { icon: 'screen', name: 'On campus', img: pantallas, video: 'usm-pantallas', time: '0:44', title: 'The system is also on the walls', text: "A screen at each room's door shows what is on now and what comes next, and updates itself.", facts: ['Entrance display with a QR code to sign up for events', 'QR check-in', '360° view of the rooms and labels for the equipment'] },
      { icon: 'node', name: 'Integrations', img: moodle, video: 'usm-moodle', time: '1:57', title: 'One course, on both sides', text: 'Materials, assignments, grades and forums stay the same in USM and in Moodle, wherever they are written.', facts: ['Open Moodle without another password', 'Confirmed bookings go to Google Calendar', 'Custom plugin for Moodle'] },
      { icon: 'model', name: 'Degree map', img: carrera, video: 'usm-carrera', time: '0:52', title: 'The whole degree on one screen', text: 'Each student sees what they have passed, what they can take and what is still locked.', facts: ['Explains what is missing for each course', 'Works out which courses unlock the most', 'Twenty degree programs loaded'] },
    ],
    demo: 'Videos are in Spanish and use demo data, and the models were trained on simulated data. End-to-end tests with Playwright, CI/CD with GitHub Actions and monitoring with New Relic.',
  },
  edu: {
    title: 'Education',
    line: [
      ["Bachelor's Degree in Information Technology", 'UTEC, 2021 to 2026', 'Software development, databases, cloud, data science and mobile apps. It closed with USM as the final project.'],
      ['Technical High School Diploma in Computer Science', 'UTU, 2018 to 2020', 'Programming, databases, networking and support.'],
    ],
    coursesTitle: 'Courses and certificates',
    courses: [['amazonaws', 'AWS Academy', 'Cloud Foundations'], ['googlecloud', 'Google Cloud', 'Computing Foundations'], ['microsoftazure', 'Microsoft Azure', 'Fundamentals'], ['kubernetes', 'Linux Foundation', 'Introduction to Kubernetes'], ['jenkins', 'Linux Foundation', 'Introduction to Jenkins'], ['ibm', 'IBM', 'Python for Data Science'], ['cisco', 'Cisco', 'Three CCNA courses and Cybersecurity Essentials']],
    sideTitle: 'Study and personal projects',
    side: [
      ['card', 'Academic management, web and Android', 'Final project of my technical degree, built as a team: users, events and claims for the registrar.', ['Permissions based on role', 'Android app connected through an API', 'Separate database for reports'], 'Java EE, Kotlin, Oracle', 'See the app on GitHub', es.edu.side[0][6]],
      ['chart', 'Five machine learning studies', 'From cleaning the data to comparing models.', ['Groups of TV shows', 'Bike demand and house prices', 'School grades and hepatitis cases'], 'Python, scikit-learn, Pandas', 'See it on GitHub', es.edu.side[1][6]],
      ['node', 'Real-time bingo', 'Several people play the same game from the browser.', ['Balls drawn live', 'A random card for each player', 'Winning card check'], 'Java, Spring Boot, WebSockets, MongoDB', 'See it on GitHub', es.edu.side[2][6]],
      ['box', 'Online store', 'A catalog with a panel to manage it.', ['Add and edit products and users', 'Admin and customer permissions', 'JWT sessions'], 'Java, Spring Boot, PostgreSQL', 'See it on GitHub', es.edu.side[3][6]],
      ['screen', 'Dev Dashboard', 'A panel of my own, in daily use, to run projects on my computer.', ['Detects each project and how to start it', 'A different port for each database', 'Live logs'], 'Node.js, Docker, WebSockets', '', ''],
    ] as [string, string, string, string[], string, string, string][],
    plot: 'Scatter plot from the TV shows study, with each group in its own color',

  },
  contact: { title: "Let's talk", text: 'Write to me about a job, a project, or to ask how I built something you saw here.', copy: 'Copy email', copied: 'Email copied', photo: 'Portrait of Mathias Pena' },
  code: 'Source code of this site',
};

export const content = { en, es };

/** Las cinco líneas: dibujo del área, color y tecnologías (slug de simple-icons y nombre). */
export const lines: [string, string, [string, string][]][] = [
  ['back', '#00a651', [['openjdk', 'Java'], ['springboot', 'Spring Boot'], ['nodedotjs', 'Node.js'], ['nestjs', 'NestJS'], ['python', 'Python'], ['fastapi', 'FastAPI']]],
  ['data', '#f2a900', [['postgresql', 'PostgreSQL'], ['mysql', 'MySQL'], ['oracle', 'Oracle'], ['redis', 'Redis'], ['prisma', 'Prisma']]],
  ['ops', '#f0303c', [['docker', 'Docker'], ['linux', 'Linux'], ['kubernetes', 'Kubernetes'], ['amazonaws', 'AWS'], ['googlecloud', 'Google Cloud'], ['githubactions', 'CI/CD'], ['sonarqube', 'SonarQube'], ['grafana', 'Grafana'], ['newrelic', 'New Relic']]],
  ['front', '#1e88ff', [['typescript', 'TypeScript'], ['react', 'React'], ['nextdotjs', 'Next.js'], ['tailwindcss', 'Tailwind']]],
  ['ai', '#a855d8', [['claude', 'Claude'], ['openai', 'OpenAI'], ['googlegemini', 'Gemini'], ['grok', 'Grok'], ['cursor', 'Cursor'], ['modelcontextprotocol', 'MCP'], ['langchain', 'LangChain']]],
];
export const usmTools = [['react', 'React'], ['typescript', 'TypeScript'], ['springboot', 'Spring Boot'], ['postgresql', 'PostgreSQL'], ['redis', 'Redis'], ['python', 'Python'], ['fastapi', 'FastAPI'], ['scikitlearn', 'scikit-learn'], ['moodle', 'Moodle'], ['googlecalendar', 'Google Calendar'], ['docker', 'Docker'], ['newrelic', 'New Relic']];
