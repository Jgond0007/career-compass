import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import CareerPath from '../models/CareerPath.js';

dotenv.config();

const samplePaths = [
  {
    name: 'Software Engineering',
    domain: 'Technology',
    description: 'Design, build, and maintain software systems — from web apps to backend services.',
    keySkills: ['Data structures & algorithms', 'Git & version control', 'System design', 'Debugging'],
    salaryRange: '₹4L – ₹18L',
    tags: ['analytical', 'technical', 'builder'],
    roadmap: [
      { step: 'Learn a core language', detail: 'C++, Java, or Python — pick one and go deep.' },
      { step: 'Practice DSA', detail: 'Solve problems consistently on a platform like LeetCode.' },
      { step: 'Build projects', detail: 'Ship 2-3 full projects with real deployment.' },
      { step: 'Apply for internships', detail: 'Target SDE internships to get real-world exposure.' },
    ],
  },
  {
    name: 'Data Science',
    domain: 'Technology',
    description: 'Extract insight from data using statistics, programming, and domain knowledge.',
    keySkills: ['Python', 'Statistics', 'SQL', 'Model evaluation'],
    salaryRange: '₹5L – ₹20L',
    tags: ['analytical', 'technical', 'curious'],
    roadmap: [
      { step: 'Learn Python + pandas', detail: 'Get comfortable with data manipulation.' },
      { step: 'Study statistics', detail: 'Probability, hypothesis testing, regression.' },
      { step: 'Build ML projects', detail: 'Kaggle competitions or personal datasets.' },
      { step: 'Learn deployment basics', detail: 'How models go from notebook to production.' },
    ],
  },
  {
    name: 'Product Management',
    domain: 'Business',
    description: 'Bridge users, engineering, and business goals to ship the right product.',
    keySkills: ['Prioritisation', 'User research', 'Roadmapping', 'Communication'],
    salaryRange: '₹6L – ₹25L',
    tags: ['people-facing', 'strategic', 'communicator'],
    roadmap: [
      { step: 'Understand the basics', detail: 'Read foundational PM resources and frameworks.' },
      { step: 'Do user research', detail: 'Talk to real users about a real problem.' },
      { step: 'Write a PRD', detail: 'Practice scoping and writing product requirements.' },
      { step: 'Get PM exposure', detail: 'APM programs or PM-adjacent internships.' },
    ],
  },
  {
    name: 'UX Design',
    domain: 'Design',
    description: 'Shape how people experience digital products through research and design.',
    keySkills: ['Wireframing', 'Usability testing', 'Prototyping', 'Visual design'],
    salaryRange: '₹3.5L – ₹15L',
    tags: ['creative', 'people-facing', 'visual'],
    roadmap: [
      { step: 'Learn design fundamentals', detail: 'Typography, color, layout, hierarchy.' },
      { step: 'Learn a tool', detail: 'Figma is the industry standard.' },
      { step: 'Build a portfolio', detail: '3-4 case studies showing your process.' },
      { step: 'Get feedback', detail: 'Share work in design communities, iterate.' },
    ],
  },
  {
    name: 'Cybersecurity',
    domain: 'Technology',
    description: 'Protect systems and data from threats through defense and risk analysis.',
    keySkills: ['Network security', 'Risk assessment', 'Penetration testing', 'Compliance'],
    salaryRange: '₹4.5L – ₹19L',
    tags: ['analytical', 'technical', 'cautious'],
    roadmap: [
      { step: 'Learn networking basics', detail: 'TCP/IP, firewalls, common protocols.' },
      { step: 'Get a foundational cert', detail: 'CompTIA Security+ or similar.' },
      { step: 'Practice in labs', detail: 'TryHackMe or HackTheBox for hands-on skills.' },
      { step: 'Specialize', detail: 'Pick a track — pentesting, GRC, or SOC analysis.' },
    ],
  },
  {
    name: 'Digital Marketing',
    domain: 'Business',
    description: 'Grow brands and products through data-driven online campaigns.',
    keySkills: ['SEO', 'Content strategy', 'Analytics', 'Paid ads'],
    salaryRange: '₹3L – ₹12L',
    tags: ['creative', 'people-facing', 'strategic'],
    roadmap: [
      { step: 'Learn the fundamentals', detail: 'SEO, content, and paid channels basics.' },
      { step: 'Get hands-on', detail: 'Run a real campaign — even for a personal project.' },
      { step: 'Learn analytics tools', detail: 'Google Analytics, Meta Ads Manager.' },
      { step: 'Build a portfolio', detail: 'Document campaigns and results you drove.' },
    ],
  },
];

async function seed() {
  await connectDB();
  await CareerPath.deleteMany({});
  await CareerPath.insertMany(samplePaths);
  console.log(`Seeded ${samplePaths.length} career paths`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});