// Contact details and profile links shared by the hero, contact section and metadata.
export const site = {
  name: 'Aditya Gupta',
  tagline: 'Computer Science & Mathematics · Yale University',
  description:
    'Aditya Gupta studies Computer Science and Mathematics at Yale, with research in Transformer interpretability, optical neural networks, and machine learning.',
  email: 'aditya.gupta.ag3434@yale.edu',
  github: 'https://github.com/g2116201',
  linkedin: 'https://www.linkedin.com/in/a0409202501g/',
  scholar: 'https://scholar.google.com/citations?hl=en&user=mSOfxeEAAAAJ',
  // To update the resume, replace public/Aditya_Gupta_Resume.pdf (keep the same file name).
  resume: '/Aditya_Gupta_Resume.pdf',
};

export const profileLinks = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Google Scholar', href: site.scholar },
].filter((link) => link.href);
