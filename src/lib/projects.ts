export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  githubUrl: string;
  liveUrl?: string;
  techStack: string[];
  image: string;
  featured: boolean;

}

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'AI-Powered Dashboard',
    description: 'A real-time analytics dashboard with machine learning predictions and interactive data visualizations.',
    longDescription: 'Built with Next.js and Python Flask backend, featuring real-time WebSocket updates and TensorFlow.js for client-side predictions.',
    githubUrl: 'https://github.com/username/ai-dashboard',
    liveUrl: 'https://ai-dashboard.demo.com',
    techStack: ['Next.js', 'TypeScript', 'Python', 'TensorFlow', 'WebSocket'],
    image: '/projects/ai-dashboard.jpg',
    featured: true,

  },
  {
    id: 'project-2',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment processing, inventory management, and admin panel.',
    longDescription: 'Complete e-commerce platform featuring Stripe integration, real-time inventory tracking, and a comprehensive admin dashboard.',
    githubUrl: 'https://github.com/username/ecommerce-platform',
    liveUrl: 'https://shop.demo.com',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
    image: '/projects/ecommerce.jpg',
    featured: true,

  },
  {
    id: 'project-3',
    title: 'Cloud DevOps Toolkit',
    description: 'Infrastructure-as-code toolkit for automated cloud deployments with CI/CD pipelines.',
    longDescription: 'Terraform modules and GitHub Actions workflows for seamless AWS/GCP deployments with monitoring and alerting.',
    githubUrl: 'https://github.com/username/devops-toolkit',
    techStack: ['Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'AWS'],
    image: '/projects/devops.jpg',
    featured: false,

  },
  {
    id: 'project-4',
    title: 'Real-time Chat App',
    description: 'Scalable messaging platform with video calls, file sharing, and end-to-end encryption.',
    longDescription: 'WebRTC-powered video chat with Socket.io for real-time messaging and AES-256 encryption for privacy.',
    githubUrl: 'https://github.com/username/chat-app',
    liveUrl: 'https://chat.demo.com',
    techStack: ['Next.js', 'Socket.io', 'WebRTC', 'MongoDB', 'Redis'],
    image: '/projects/chat.jpg',
    featured: true,

  }
];

export const techStackColors: Record<string, string> = {
  'Next.js': '#000000',
  'React': '#61DAFB',
  'TypeScript': '#3178C6',
  'Python': '#3776AB',
  'Node.js': '#339933',
  'PostgreSQL': '#4169E1',
  'MongoDB': '#47A248',
  'Redis': '#DC382D',
  'Docker': '#2496ED',
  'Kubernetes': '#326CE5',
  'AWS': '#FF9900',
  'Terraform': '#7B42BC',
  'TensorFlow': '#FF6F00',
  'Socket.io': '#010101',
  'WebRTC': '#333333',
  'Stripe': '#635BFF',
  'GitHub Actions': '#2088FF'
};
