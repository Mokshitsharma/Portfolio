import type { Role } from './types';

// Dates follow the offer letter or certificate for each role. Roles without a supporting document are kept
// out of the published list (see private/, git-ignored).

const drive = (id: string, label = 'Internship document'): { label: string; href: string; kind: 'document' } => ({
  label,
  href: `https://drive.google.com/file/d/${id}/view?usp=sharing`,
  kind: 'document',
});

export const roles: Role[] = [
  {
    id: 'E18',
    org: 'Astrapse Labs LLP',
    place: 'Remote Internship',
    title: 'AI/ML Engineer',
    start: '2026-12',
    end: 'present',
    type: 'Internship',
    work: [
      'Took over a basic prototype of a hotel procurement platform and rebuilt it, including the machine learning and the food and beverage section.',
      'An ML pipeline turns a hotel’s 50-page brochure into structured items and quantities in about 1 second.',
      'An LLM assistant reads the brochure, flags quantity gaps (18 items listed for 20 rooms), asks why and corrects the order.',
      'A price engine combines past prices with live market prices and gives the hotel a benchmark for every requirement.',
      'A ranking scores suppliers on price, location, quality and response time. A quote advisor compares their offers and drafts the question to ask each one.',
      'A hotel described in plain words, or a room list, becomes a filled-in project. A plan checker then points out missing or unusual values and proposes the fix.',
      'A separate system of AI agents searches several platforms for potential clients and hands the leads to the sales team.',
      'Cloud work on AWS (EC2 and S3) and Firebase with OTP sign-in, plus a better interface, more accurate calculations and multithreading.',
    ],
    workAreas: ['Platform rebuild', 'Document ML', 'LLM assistant', 'Price engine', 'Suppliers and quotes', 'Smart start and checks', 'Multi-agent lead generation', 'Cloud and quality'],
  },
  {
    id: 'E01',
    org: 'Movigo Innovations Pvt. Ltd.',
    place: 'Indore',
    title: 'Founding Engineer (AI/ML)',
    titles: [
      { title: 'App Developer (part-time)', from: '2026-04' },
      { title: 'Lead App Developer (full-time)', from: '2026-05' },
      { title: 'Founding Engineer (AI/ML)', from: '2026-06' },
    ],
    start: '2026-04',
    end: '2026-11',
    type: 'Employment',
    summary:
      'I built the product from zero and launched it, then added the data and AI layer that ran it: forecasting, cancellation-risk scoring, dispatch ranking and pricing, a voice calling agent, a support copilot and document verification. Later I also reviewed the work of two junior engineers.',
    work: [
      'Live in production when I left: demand forecasting, cancellation-risk scoring, smart dispatch ranking, supply-aware surge pricing, fraud and churn detection and ETA correction, tracked with MLflow and drift monitoring (reported).',
      'Cancellations fell from 40% to 12% while daily bookings grew from about 140 to about 400 in September and October 2026. Price-match accuracy rose from 65% to 92% (reported by Movigo).',
      'A voice calling agent that handled 1,200+ calls and resolved 81% without a person, and a RAG support copilot for driver and retailer policy questions, both with human escalation (reported).',
      'OCR with checksum validation, face match and a human-review queue, keeping identity data masked (reported).',
      'A Node.js and MongoDB backend with real-time dispatch, race-safe booking acceptance and signature-verified Razorpay payments; Flutter driver and retailer apps on Google Play and the App Store.',
      'Server-driven pricing, zones and dispatch radius that operations change without an app release; releases on Codemagic; a move from a VPS to AWS (reported).',
      'Live tracking and chat moved from Socket.IO to Pusher under real traffic with no downtime. A 60-second cache cut pricing reads on the database from 100+ a second to zero, and a self-hosted map router cut the Google Maps bill.',
      'Reports for the founders on demand by zone, driver performance, pricing and expansion, and the product specs for surge pricing, driver incentives, referrals and loyalty.',
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'Flutter', 'Pusher', 'Razorpay', 'Firebase Cloud Messaging', 'OSRM', 'Codemagic'],
    workAreas: ['Applied ML', 'Results', 'Voice AI and RAG', 'Document verification', 'Platform', 'Operations and cloud', 'Speed and cost', 'Analysis and product'],
    projects: ['movigo'],
  },
  {
    id: 'E03', org: 'Kangaroo Software Pvt. Ltd.', place: 'Indore', title: 'Data Science Intern',
    start: '2025-10', end: '2026-01', type: 'Internship',
    summary: 'Machine-learning models and chatbots for 12+ clients of a company that builds software for other businesses, from data preparation to delivery. On average client sales rose 18%, profit rose 15% and expenses fell 10% (as reported). Also a sales forecasting model with 79% accuracy, a chatbot designed around ethical AI and a speech-to-text solution.',
    proof: [drive('1ZPBgGkkDBb1CWGArpvjBl-zUiDwCzPo1')],
    work: [
      'A sales prediction model that reached 79% accuracy on weekly sales.',
      'Machine-learning models and chatbots for 12+ clients, from data preparation to delivery. On average their sales rose 18%, profit rose 15% and expenses fell 10% (as reported).',
      'An AI chatbot designed around ethical AI.',
      'A speech-to-text solution.',
    ],
    workAreas: [
      'Sales prediction',
      'Client work',
      'Chatbot',
      'Speech',
    ],
  },
  {
    id: 'E16', org: 'SaiKet Systems', title: 'Data Science Intern', start: '2025-11', end: '2025-12', type: 'Internship',
    terms: 'Remote, one month',
    summary: 'All six stages of a telecom churn project: data preparation, exploratory analysis, segmentation, churn models, evaluation with ROC-AUC and retention recommendations.',
    work: [
      'Prepared the telecom customer data and explored it.',
      'Split customers into segments and trained models that predict who will leave.',
      'Evaluated the models with ROC curves and AUC.',
      'Turned the results into advice on how to keep customers.',
      'Completed all six tasks of the project.',
    ],
  },
  {
    id: 'E17', org: 'Code Alpha', title: 'Data Science Intern', start: '2025-11', end: '2025-12', type: 'Virtual internship',
    terms: 'One month',
    summary: 'A Random Forest model for car prices, a linear regression that predicts sales from ad spend, and an analysis of Indian unemployment by region and month.',
    work: [
      'Predicted car selling prices with a Random Forest model.',
      'Predicted sales from TV, radio and newspaper ad spend with linear regression.',
      'Analysed unemployment in India by region and month, with heatmaps, line plots and pivot tables.',
    ],
  },
  {
    id: 'E06', org: 'SaiKet Systems', title: 'Power BI Intern', start: '2025-09', end: '2025-10', type: 'Virtual internship',
    summary: 'A customer churn dashboard in Power BI, by demographics, tenure, contract type, payment method and internet service.',
    proof: [drive('1L1smoZpG5rqaDuqyiiRZ7F5xrCGrUrFU')],
    work: [
      'Cleaned the customer data and measured the churn rate.',
      'Built a Power BI dashboard of churn by demographics and tenure.',
      'Compared churn by contract type, payment method and internet service.',
    ],
  },
  {
    id: 'E07', org: 'CODEXINTERN', title: 'AI/ML Intern', start: '2025-08', end: '2025-08', type: 'Virtual internship',
    terms: 'One month',
    summary: 'A spam detector, a Flask sentiment app, a voice assistant, a Gemini chatbot and a speech-to-image generator.',
    proof: [drive('13TDYLf6l5M-fISFdyKeCpK9THZ8sjfgl', 'Completion certificate')],
    work: [
      'A spam mail detector.',
      'A web app in Flask that reads the sentiment of a text.',
      'A voice-activated assistant and a chatbot on Google Gemini.',
      'A generator that turns speech into images.',
    ],
  },
  {
    id: 'E08', org: 'CODEXINTERN', title: 'Python Development Intern', start: '2025-08', end: '2025-08', type: 'Virtual internship',
    terms: 'One month',
    summary: 'A CSV analysis tool, a house price model and a NumPy matrix calculator.',
    work: [
      'A tool that analyses CSV files.',
      'A model that predicts house prices.',
      'A matrix calculator built with NumPy.',
    ],
  },
  {
    id: 'E09', org: 'Bluestock Fintech', title: 'Software Developer Intern', start: '2025-04', end: '2025-05', type: 'Internship',
    terms: 'Part-time, remote',
    summary: 'Full-stack applications, with AI chatbots added through APIs.',
    proof: [drive('1fRrLmzs8o4JA1FHBOWhm6W_OEsr9Cp1L')],
    work: [
      'Developed full-stack applications.',
      'Added AI chatbots to them through APIs.',
    ],
  },
  {
    id: 'E10', org: 'Afame Technologies', title: 'Data Analyst Intern', start: '2025-02', end: '2025-03', type: 'Internship',
    summary: 'Analysis of sales data to support sales decisions.',
    proof: [drive('1S_TLmbYtnc6IfMLME0pW3wFo5Z7WhAJx')],
    work: [
      'Analysed sales data to support sales decisions.',
    ],
  },
  {
    id: 'E11', org: 'TechnoHacks Solutions Pvt. Ltd.', title: 'C and C++ Programming Intern', start: '2024-11', end: '2024-12', type: 'Internship',
    terms: 'One month',
    summary: 'Three programming tasks in C and three in C++.',
    proof: [drive('1rMo4I9OJaZHzQVMW6GyDfd_jXPuqJ3B8')],
    work: [
      'Solved three programming tasks in C.',
      'Solved three programming tasks in C++.',
    ],
  },
  {
    id: 'E04', org: 'CodSoft', title: 'C++ Programming Intern', start: '2024-11', end: '2024-12', type: 'Virtual internship',
    terms: 'Four weeks',
    summary: 'Five C++ programs, including tic-tac-toe, a to-do list and a student grading system.',
    proof: [drive('17C14sTkWIYQkFV2SpCI5Cz2dcgO5Rs66')],
    work: [
      'A number guessing game and a simple calculator.',
      'Tic-tac-toe.',
      'A to-do list.',
      'A student grading system.',
    ],
  },
  {
    id: 'E12', org: 'Evoastra Ventures', title: 'Artificial Intelligence Intern', start: '2024-10', end: '2024-11', type: 'Internship',
    terms: 'One month',
    summary: 'A sentiment-analysis pipeline on 50,000+ Reddit posts: cleaned and prepared the text, then compared logistic regression and naive Bayes on TF-IDF features.',
    tech: ['Python', 'TF-IDF', 'Logistic regression', 'Naive Bayes'],
    work: [
      'Cleaned and prepared 50,000+ Reddit posts.',
      'Turned the text into TF-IDF features.',
      'Compared logistic regression with naive Bayes for sentiment analysis.',
    ],
  },
  {
    id: 'E13', org: 'Cognifyz Technologies', title: 'Data Scientist Intern', start: '2024-09', end: '2024-10', type: 'Internship',
    summary: 'Regression models that predict restaurant ratings, reaching R-squared 0.84 after feature engineering.',
    tech: ['Python', 'Regression models', 'Feature engineering'],
    proof: [drive('1qFCF_sY7sBTlVZ4C5Sid1u83UTrHNwz5')],
    work: [
      'Cleaned the restaurant data and studied its correlations.',
      'Engineered the features and trained regression models in scikit-learn.',
      'Predicted restaurant ratings with an R-squared of 0.84.',
    ],
  },
  {
    id: 'E14', org: 'Edureka', title: 'Data Science and Machine Learning Internship Program', start: '2024-06', end: '2024-06', type: 'Internship programme',
    proof: [drive('1I7nzd7g--EGjRusjIJ5gIRsNwh2DXT7G', 'Certificate')],
  },
];

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatMonth(ym: string) {
  if (ym === 'present') return 'Present';
  const [y, m] = ym.split('-');
  return `${months[Number(m) - 1]} ${y}`;
}

export function formatRange(start: string, end: string) {
  if (start === end) return formatMonth(start);
  const [sy] = start.split('-');
  const [ey] = end.split('-');
  if (end !== 'present' && sy === ey) return `${formatMonth(start).split(' ')[0]} - ${formatMonth(end)}`;
  return `${formatMonth(start)} - ${formatMonth(end)}`;
}

export const currentRole = roles.find((r) => r.id === 'E18')!;
export const mainRole = roles.find((r) => r.id === 'E01')!; // Movigo, the main engineering job
export const internships = roles.filter((r) => r.type !== 'Employment' && r !== currentRole); // earlier internships
