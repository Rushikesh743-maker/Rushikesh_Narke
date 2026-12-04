import type { TechLogoId } from '../components/skills/TechLogo';

export type BlueprintIconId =
  | 'code'
  | 'model'
  | 'vision'
  | 'speech'
  | 'stack'
  | 'foundations';

export interface TechNodeItem {
  name: string;
  logoId: TechLogoId;
  detailLabel?: string;
}

export interface BlueprintSubgroup {
  label: string;
  items: readonly TechNodeItem[];
}

export interface BlueprintModule {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  accentColor: string;
  wing: 'left' | 'right';
  slot: 0 | 1 | 2;
  description: string;
  icon: BlueprintIconId;
  subgroups: readonly BlueprintSubgroup[];
}

export const ENGINEERING_MODULES: readonly BlueprintModule[] = [
  {
    id: 'programming-languages',
    index: '01',
    title: 'Programming Languages',
    shortTag: 'SYNTAX · LOGIC',
    accentColor: '#61AFEF',
    wing: 'left',
    slot: 0,
    icon: 'code',
    description:
      'Languages used to build applications, implement logic and work with data.',
    subgroups: [
      {
        label: 'Languages',
        items: [
          { name: 'Python', logoId: 'python' },
          { name: 'Java', logoId: 'java' },
          { name: 'JavaScript', logoId: 'javascript' },
          { name: 'TypeScript', logoId: 'typescript' },
          { name: 'SQL', logoId: 'sql' },
          { name: 'HTML', logoId: 'html5' },
          { name: 'CSS', logoId: 'css3' },
        ],
      },
    ],
  },
  {
    id: 'ai-machine-learning',
    index: '02',
    title: 'AI & Machine Learning',
    shortTag: 'MODELING · EVAL',
    accentColor: '#C678DD',
    wing: 'left',
    slot: 1,
    icon: 'model',
    description:
      'Machine learning workflows, model interpretation and predictive systems.',
    subgroups: [
      {
        label: 'Modeling & Interpretability',
        items: [
          { name: 'XGBoost', logoId: 'xgboost' },
          { name: 'SHAP', logoId: 'shap' },
          { name: 'PyTorch', logoId: 'pytorch' },
          { name: 'Model Evaluation', logoId: 'evaluation' },
          { name: 'Predictive Modeling', logoId: 'predictive' },
          { name: 'Supervised Learning', logoId: 'supervised' },
        ],
      },
    ],
  },
  {
    id: 'computer-vision-robotics',
    index: '03',
    title: 'Computer Vision & Robotics',
    shortTag: 'PERCEPTION · ROS',
    accentColor: '#E5C07B',
    wing: 'left',
    slot: 2,
    icon: 'vision',
    description:
      'Visual perception, object detection and robotics-related development.',
    subgroups: [
      {
        label: 'Perception & Robotics',
        items: [
          { name: 'YOLO', logoId: 'yolo' },
          { name: 'OpenCV', logoId: 'opencv' },
          { name: 'CARLA', logoId: 'carla' },
          { name: 'Object Detection', logoId: 'detection' },
          { name: 'ROS 2', logoId: 'ros' },
        ],
      },
    ],
  },
  {
    id: 'ai-speech-systems',
    index: '04',
    title: 'AI & Speech Systems',
    shortTag: 'AUDIO · EXTRACTION',
    accentColor: '#56B6C2',
    wing: 'right',
    slot: 0,
    icon: 'speech',
    description:
      'Speech intelligence, multilingual processing and structured information extraction.',
    subgroups: [
      {
        label: 'Speech & Extraction',
        items: [
          { name: 'Speech-to-Text Integration', logoId: 'stt' },
          { name: 'Multilingual Audio Processing', logoId: 'multilingual' },
          { name: 'Evidence-Grounded Information Extraction', logoId: 'extraction' },
        ],
      },
    ],
  },
  {
    id: 'full-stack-engineering',
    index: '05',
    title: 'Full-Stack Engineering',
    shortTag: 'CLIENT · API · DB',
    accentColor: '#98C379',
    wing: 'right',
    slot: 1,
    icon: 'stack',
    description:
      'Building complete applications across frontend, backend, APIs and databases.',
    subgroups: [
      {
        label: 'Frontend',
        items: [
          { name: 'React.js', logoId: 'react' },
          { name: 'Vite', logoId: 'vite' },
          { name: 'Tailwind CSS', logoId: 'tailwindcss' },
        ],
      },
      {
        label: 'Backend',
        items: [
          { name: 'Node.js', logoId: 'nodedotjs' },
          { name: 'Express.js', logoId: 'express' },
          { name: 'Python FastAPI', logoId: 'fastapi' },
          { name: 'Spring Boot', logoId: 'springboot' },
          { name: 'REST APIs', logoId: 'restapi' },
        ],
      },
      {
        label: 'Databases',
        items: [
          { name: 'PostgreSQL', logoId: 'postgresql' },
          { name: 'MySQL', logoId: 'mysql' },
          { name: 'MongoDB', logoId: 'mongodb' },
          { name: 'Supabase', logoId: 'supabase' },
        ],
      },
    ],
  },
  {
    id: 'cs-foundations-tools',
    index: '06',
    title: 'CS Foundations & Tools',
    shortTag: 'CORE CS · TOOLING',
    accentColor: '#E06C75',
    wing: 'right',
    slot: 2,
    icon: 'foundations',
    description:
      'Computer science fundamentals, application architecture and development tools.',
    subgroups: [
      {
        label: 'Concepts',
        items: [
          { name: 'Data Structures & Algorithms', logoId: 'dsa' },
          { name: 'OOP', logoId: 'oop' },
          { name: 'DBMS', logoId: 'dbms' },
          { name: 'JWT Authentication', logoId: 'jwt' },
          { name: 'Role-Based Access Control', logoId: 'rbac' },
          { name: 'API Integration', logoId: 'apiintegration' },
        ],
      },
      {
        label: 'Tools',
        items: [
          { name: 'Git', logoId: 'git' },
          { name: 'GitHub', logoId: 'github' },
          { name: 'Docker', logoId: 'docker' },
          { name: 'VS Code', logoId: 'vscode' },
          { name: 'Vercel', logoId: 'vercel' },
        ],
      },
    ],
  },
] as const;
