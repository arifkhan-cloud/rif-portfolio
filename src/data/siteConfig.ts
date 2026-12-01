export const personalInfo = {
  brand: 'rif',
  name: 'Arif Ikbal Khan',
  role: 'Full-Stack Developer & Creative Technologist',
  education: 'M.Tech in Electronics and Communication Engineering',
  location: 'Bangalore , India',
  whatsappNumber: '918820521007',
  availability: false,
  linkedin: '',
  github: '',
  tagline: 'Ideas into digital reality.',
}

export const services = [
  { number: '01', title: 'Website development', text: 'Business websites, portfolios, landing pages and responsive experiences built around your goals.', icon: 'WEB', tone: 'lime', tags: ['Websites', 'Responsive UI', 'SEO-ready'] },
  { number: '02', title: 'Full-stack applications', text: 'Useful digital products with considered interfaces, robust functionality and connected data.', icon: 'APP', tone: 'violet', tags: ['React', 'APIs', 'Product thinking'] },
  { number: '03', title: 'E-commerce solutions', text: 'Product catalogues and shopping journeys that make browsing, managing and enquiring feel simple.', icon: 'SHOP', tone: 'cyan', tags: ['Catalogues', 'Cart', 'Inventory'] },
  { number: '04', title: 'Dashboards & systems', text: 'Purpose-built admin tools for inventory, operations, data management and everyday workflows.', icon: 'DATA', tone: 'coral', tags: ['Admin tools', 'Operations', 'Reporting'] },
  { number: '05', title: 'Automation & IoT', text: 'Connected interfaces and practical software concepts inspired by electronics and smart spaces.', icon: 'IOT', tone: 'lime', tags: ['IoT concepts', 'Monitoring', 'Automation'] },
  { number: '06', title: 'Custom digital solutions', text: 'From early prototype to a focused internal tool, work together to find the right shape for your idea.', icon: 'IDEA', tone: 'violet', tags: ['Prototypes', 'Consultation', 'Custom builds'] },
]

export const projects = [
  {
    id: 'tuntuni',
    title: 'Tuntuni Electronics',
    category: 'E-Commerce',
    type: 'Independent build',
    description: 'A lightweight electronics and smart-automation storefront with a static product catalogue, local inventory workspace and WhatsApp enquiry flow.',
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    features: ['Responsive product discovery', 'Local inventory editing and export', 'WhatsApp booking requests'],
    url: 'https://arifkhan-cloud.github.io/tuntuni-electronics/',
    tone: 'project-tuntuni',
    status: 'Live project',
  },
  {
    id: 'easybuy',
    title: 'EasyBuy',
    category: 'Web Applications',
    type: 'Product build',
    description: 'An ongoing product and inventory management application. This entry is a work-in-progress overview; details will be updated as the build evolves.',
    technologies: ['Next.js', 'React', 'TypeScript'],
    features: ['Product and inventory workflows', 'Management-focused interface', 'Iterative product development'],
    url: '',
    tone: 'project-easybuy',
    status: 'In progress',
  },
]

export const skillGroups = [
  { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { name: 'Backend', items: ['Java', 'Spring Boot', 'REST APIs'] },
  { name: 'Database', items: ['Oracle SQL'] },
  { name: 'DevOps & delivery', items: ['Git', 'GitHub', 'Maven', 'Docker', 'CI/CD'] },
  { name: 'Education', items: ['M.Tech', 'Electronics and Communication Engineering'] },
]

export const processSteps = [
  ['01', 'Discover', 'We talk through your idea, audience, goals and practical constraints.'],
  ['02', 'Plan & design', 'Shape the scope and structure, then map a clear user experience.'],
  ['03', 'Develop', 'Build the interface and functionality in thoughtful, testable steps.'],
  ['04', 'Test & refine', 'Check the details across devices and improve what needs attention.'],
  ['05', 'Launch', 'Prepare the finished experience for deployment and handover.'],
]

export const socialLinks = [
  { label: 'GitHub', url: personalInfo.github },
  { label: 'LinkedIn', url: personalInfo.linkedin },
].filter((link) => Boolean(link.url))
