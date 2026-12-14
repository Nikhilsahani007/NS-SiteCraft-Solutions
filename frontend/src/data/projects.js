const projects = [
  {
    "id": 1,
    "title": "FemRise Club",
    "category": "Client work · Live website",
    "description": "A women's community website bringing events, membership information and community engagement into one digital experience. Explore the live website to see the work.",
    "techStack": [],
    "tags": [
      "Client work"
    ],
    "featured": true,
    "demo": "https://femrise-club.vercel.app/"
  },
  {
    "id": 2,
    "title": "NS SiteCraft Solutions",
    "category": "Studio website · Live",
    "description": "Our own cinematic website, combining a 3D hero, responsive layouts and an enquiry experience.",
    "techStack": [
      "React",
      "Vite",
      "Three.js",
      "GSAP"
    ],
    "tags": [
      "Studio work"
    ],
    "featured": true,
    "demo": "https://ns-sitecraft-solutions.vercel.app/"
  }
];

export const allTags = ['All', 'Client work', 'Studio work'];
export const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
export default projects;
