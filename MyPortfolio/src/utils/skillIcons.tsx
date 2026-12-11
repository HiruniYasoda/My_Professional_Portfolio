import React from 'react';
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiOpenjdk,
  SiPython,
  SiCplusplus,
  SiC,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiFigma,
  SiAdobephotoshop,
  SiDocker,
  SiGit,
  SiGithub,
  SiLinux,
  SiTensorflow,
  SiOpencv,
  SiPostman,
  SiVercel,
  SiRender,
  SiAmazonaws,
  SiGooglecloud,
  SiVite,
  SiFlutter,
  SiDjango,
  SiFastapi,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { Code2, Workflow } from 'lucide-react';

export interface IconOption {
  key: string;
  label: string;
}

// List of selectable icon keys used inside the Admin Skills modal
export const SKILL_ICON_OPTIONS: IconOption[] = [
  { key: 'auto', label: 'Auto-detect from Name' },
  { key: 'react', label: 'React / React Native' },
  { key: 'javascript', label: 'JavaScript' },
  { key: 'typescript', label: 'TypeScript' },
  { key: 'nextjs', label: 'Next.js' },
  { key: 'java', label: 'Java' },
  { key: 'python', label: 'Python' },
  { key: 'cpp', label: 'C++' },
  { key: 'c', label: 'C' },
  { key: 'html', label: 'HTML5' },
  { key: 'css', label: 'CSS3' },
  { key: 'tailwind', label: 'Tailwind CSS' },
  { key: 'nodejs', label: 'Node.js' },
  { key: 'express', label: 'Express.js' },
  { key: 'ballerina', label: 'Ballerina' },
  { key: 'mysql', label: 'MySQL' },
  { key: 'mongodb', label: 'MongoDB' },
  { key: 'postgresql', label: 'PostgreSQL' },
  { key: 'firebase', label: 'Firebase' },
  { key: 'figma', label: 'Figma' },
  { key: 'photoshop', label: 'Adobe Photoshop' },
  { key: 'docker', label: 'Docker' },
  { key: 'git', label: 'Git' },
  { key: 'github', label: 'GitHub' },
  { key: 'aws', label: 'AWS' },
  { key: 'gcp', label: 'Google Cloud' },
  { key: 'linux', label: 'Linux' },
  { key: 'tensorflow', label: 'TensorFlow' },
  { key: 'opencv', label: 'OpenCV' },
  { key: 'postman', label: 'Postman' },
  { key: 'vercel', label: 'Vercel' },
  { key: 'render', label: 'Render' },
  { key: 'vite', label: 'Vite' },
  { key: 'flutter', label: 'Flutter' },
  { key: 'django', label: 'Django' },
  { key: 'fastapi', label: 'FastAPI' },
];

/**
 * Resolves a human-readable skill name or manual iconKey into a colored brand icon.
 * Falls back to a clean code icon when no specific technology matches.
 */
export function renderSkillIcon(skillName: string, iconKey?: string, size = 28): React.ReactNode {
  const key = (iconKey && iconKey !== 'auto' ? iconKey : skillName).toLowerCase().trim();

  if (key.includes('react')) return <SiReact size={size} className="text-[#61DAFB]" />;
  if (key.includes('next')) return <SiNextdotjs size={size} className="text-white" />;
  if (key.includes('typescript') || key === 'ts') return <SiTypescript size={size} className="text-[#3178C6]" />;
  if (key.includes('javascript') || key.includes('es6') || key === 'js') {
    return <SiJavascript size={size} className="text-[#F7DF1E] rounded-sm" />;
  }
  if (key.includes('java') && !key.includes('javascript')) {
    return <FaJava size={size} className="text-[#ED8B00]" />;
  }
  if (key.includes('jdk')) return <SiOpenjdk size={size} className="text-[#ED8B00]" />;
  if (key.includes('python')) return <SiPython size={size} className="text-[#3776AB]" />;
  if (key.includes('c++') || key.includes('cpp')) return <SiCplusplus size={size} className="text-[#00599C]" />;
  if (key === 'c' || key.startsWith('c ') || key.includes('c language')) {
    return <SiC size={size} className="text-[#A8B9CC]" />;
  }
  if (key.includes('html')) return <SiHtml5 size={size} className="text-[#E34F26]" />;
  if (key.includes('css') && !key.includes('tailwind')) return <SiCss3 size={size} className="text-[#1572B6]" />;
  if (key.includes('tailwind')) return <SiTailwindcss size={size} className="text-[#06B6D4]" />;
  if (key.includes('node')) return <SiNodedotjs size={size} className="text-[#339933]" />;
  if (key.includes('express')) return <SiExpress size={size} className="text-slate-200" />;
  if (key.includes('ballerina')) {
    return (
      <div
        className="flex items-center justify-center rounded-md bg-teal-500/20 border border-teal-400/40 text-teal-300"
        style={{ width: size, height: size }}
      >
        <Workflow size={Math.round(size * 0.65)} />
      </div>
    );
  }
  if (key.includes('mysql')) return <SiMysql size={size} className="text-[#4479A1]" />;
  if (key.includes('mongo')) return <SiMongodb size={size} className="text-[#47A248]" />;
  if (key.includes('postgres')) return <SiPostgresql size={size} className="text-[#4169E1]" />;
  if (key.includes('firebase')) return <SiFirebase size={size} className="text-[#FFCA28]" />;
  if (key.includes('figma')) return <SiFigma size={size} className="text-[#F24E1E]" />;
  if (key.includes('photoshop') || key === 'ps') {
    return <SiAdobephotoshop size={size} className="text-[#31A8FF]" />;
  }
  if (key.includes('docker')) return <SiDocker size={size} className="text-[#2496ED]" />;
  if (key.includes('github')) return <SiGithub size={size} className="text-white" />;
  if (key.includes('git')) return <SiGit size={size} className="text-[#F05032]" />;
  if (key.includes('aws') || key.includes('amazon')) return <SiAmazonaws size={size} className="text-[#FF9900]" />;
  if (key.includes('gcp') || key.includes('google cloud')) return <SiGooglecloud size={size} className="text-[#4285F4]" />;
  if (key.includes('linux')) return <SiLinux size={size} className="text-[#FCC624]" />;
  if (key.includes('tensorflow')) return <SiTensorflow size={size} className="text-[#FF6F00]" />;
  if (key.includes('opencv')) return <SiOpencv size={size} className="text-[#5C3EE8]" />;
  if (key.includes('postman')) return <SiPostman size={size} className="text-[#FF6C37]" />;
  if (key.includes('vercel')) return <SiVercel size={size} className="text-white" />;
  if (key.includes('render')) return <SiRender size={size} className="text-[#46E3B7]" />;
  if (key.includes('vite')) return <SiVite size={size} className="text-[#646CFF]" />;
  if (key.includes('flutter')) return <SiFlutter size={size} className="text-[#02569B]" />;
  if (key.includes('django')) return <SiDjango size={size} className="text-[#092E20]" />;
  if (key.includes('fastapi')) return <SiFastapi size={size} className="text-[#009688]" />;

  // Default fallback icon for any custom tool or skill
  return <Code2 size={size} className="text-purple-400" />;
}
