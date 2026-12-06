const fs = require('fs');
const path = require('path');
let html = fs.readFileSync(path.resolve(__dirname, '../onepage-cv.html'), 'utf8');
const translations = [
  ['<html lang="en">','<html lang="es">'],
  ['Education</h2>','Formación</h2>'], ['Languages</h2>','Idiomas</h2>'], ['Toolkit</h2>','Herramientas</h2>'], ['Communities</h2>','Comunidades</h2>'], ['Courses</h2>','Cursos</h2>'],
  ['Double Degree in Computer Science Engineering + Business Administration','Doble grado en Ingeniería Informática + ADE'],
  ['2025 – present','2025 – actualidad'],
  ['UGR distinctions','Distinciones UGR'],
  ['Honours: Linear Algebra (9.8/10), Political Economy (9.3/10). Top cohort marks: Calculus and Programming Fundamentals.','Matrículas de honor: Álgebra Lineal (9,8/10) y Economía Política (9,3/10). Mejores notas: Cálculo y Fundamentos de Programación.'],
  ['Technology &amp; Science track','Bachillerato de Ciencias y Tecnología'],
  ['Spanish</strong><span>Native','Español</strong><span>Nativo'],
  ['English</strong><span>TOEFL','Inglés</strong><span>TOEFL'],
  ['French</strong><span>Basic','Francés</strong><span>Básico'],
  ['Programming &amp; AI','Programación e IA'], ['Python libraries','Librerías Python'], ['LLM orchestration','Orquestación de LLM'],
  ['Automation &amp; delivery','Automatización y ejecución'], ['Product &amp; sales','Producto y ventas'],
  ['ROI focus · Cold outreach · Client delivery · Operational delegation','Enfoque en ROI · Venta a puerta fría · Clientes · Delegación operativa'],
  ['European University Alliance','Alianza Universitaria Europea'], ['Event organizing team','Organización de eventos'], ['Former mentor to entrepreneurs and startups','Exmentor de emprendedores y startups'],
  ['150 hours · 6 ECTS','150 horas · 6 ECTS'],
  ['Computer Science Engineering + Business Administration student. I build AI products and systems that connect technology, business and distribution.','Estudiante de Ingeniería Informática + ADE. Construyo productos y sistemas de IA que conectan tecnología, negocio y distribución.'],
  ['5M+ cumulative views across platforms','Más de 5 M de visualizaciones acumuladas'], ['from AI-powered content systems, August–November 2026.','con sistemas de contenido impulsados por IA, agosto–noviembre de 2026.'],
  ['Selected impact','Impacto destacado'], ['Winners — Best AI Solution · 2nd Overall','Ganadores: mejor solución de IA · 2.º global'],
  ['Team earned two of four competition awards, among 60+ participants.','El equipo obtuvo dos de los cuatro premios entre más de 60 participantes.'],
  ['Winner · GenAI Arena by SIDN','Ganadores · GenAI Arena by SIDN'],
  ['Predictive ad optimization. Estimated potential savings of ~€12,000/month. Audience Choice Award.','Optimización publicitaria predictiva. Ahorro potencial estimado de ~12.000 €/mes. Premio del público.'],
  ['Client work','Clientes'], ['First AI automation client at 16','Primer cliente de automatización con IA a los 16'],
  ["From understanding a client's need to scoping, building and delivering automations.",'De entender la necesidad del cliente a definir, construir y entregar automatizaciones.'],
  ['Experience &amp; projects','Experiencia y proyectos'], ['AI-Powered Content Systems','Sistemas de contenido con IA'], ['Aug 2026 – present','Ago 2026 – actualidad'],
  ['Production, distribution and content strategy with AI; 5M+ cumulative views as of November 2026.','Producción, distribución y estrategia de contenido con IA; más de 5 M de visualizaciones acumuladas hasta noviembre de 2026.'],
  ['Team solution for Mars exploration routes using terrain data, mission constraints and AI agents. Contributed product vision, inter-agent communication protocol, and the main scientific and business pitch.','Solución en equipo para rutas de exploración marciana con datos del terreno, restricciones de misión y agentes de IA. Aporté visión de producto, protocolo entre agentes y presentación científica y de negocio.'],
  ['backend integration, technical documentation, validation and pitch.','integración backend, documentación técnica, validación y presentación.'], ['Featured in IDEAL En Clase','Artículo en IDEAL En Clase'],
  ['Technical co-founder','Cofundador técnico'], ['AI infrastructure and product development. Selected and awarded a scholarship for the BIP at Universidade do Minho, Portugal: entrepreneurship and international collaboration.','Infraestructura de IA y desarrollo de producto. Seleccionados y becados para el BIP de la Universidade do Minho (Portugal): emprendimiento y colaboración internacional.'],
  ['First client work · Canal Online SL &amp; others','Primeros clientes · Canal Online SL y otros'],
  ['Client communication, project scoping and delivery of content automation and CRM integrations.','Comunicación con clientes, definición de proyectos y entrega de automatizaciones de contenido e integraciones CRM.'],
  ['Programs &amp; recognition','Programas y reconocimientos'], ['Selected &amp; awarded scholarships:','Seleccionado y becado:'],
  ['London Tech Week 2026 attendance and Imperial College London visit.','Asistencia a London Tech Week 2026 y visita a Imperial College London.'],
  ['personally closed five door-to-door sales during the hackathon, continued prospecting for weeks, and returned the next year as a project mentor.','cerré personalmente cinco ventas a puerta fría durante el hackatón, continué la prospección varias semanas y volví al año siguiente como mentor.'],
  ['SEO printer website: approximately 8,700 monthly organic visits historically.','Web SEO de impresoras: unas 8.700 visitas orgánicas mensuales históricas.'],
  ['youngest speaker. Attendee 2024; scholarship recipient 2025.','ponente más joven. Asistente en 2024; becado en 2025.'],
  ['3rd prize','tercer premio'], ['participant.','participante.'],
  ['Credential ↗','Credencial ↗']
];
for (const [from,to] of translations) {
  if (!html.includes(from)) throw new Error(`Missing CV source text: ${from}`);
  html = html.replaceAll(from,to);
}
html = html.replace('</head>', '<style>.main .block{margin-bottom:2.5mm}.entry{margin-bottom:4pt}.bullets li{font-size:7.8pt;line-height:1.23}.highlight p{font-size:7.8pt}.summary{font-size:9pt;line-height:1.3}.sidebar .block{margin-bottom:4mm}.side-list li{padding:2.7pt 0;font-size:8pt}</style></head>');
fs.writeFileSync(path.resolve(__dirname, '../onepage-cv-es.html'),html);
