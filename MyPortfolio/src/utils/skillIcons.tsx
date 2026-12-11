import React from 'react';
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiVuedotjs,
  SiOpenjdk,
  SiPython,
  SiCplusplus,
  SiC,
  SiCsharp,
  SiDotnet,
  SiPhp,
  SiR,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiSpringboot,
  SiApachekafka,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiSupabase,
  SiFigma,
  SiAdobephotoshop,
  SiDocker,
  SiTerraform,
  SiMicrosoftazure,
  SiGit,
  SiGithub,
  SiLinux,
  SiTensorflow,
  SiOpencv,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiPostman,
  SiJunit5,
  SiSelenium,
  SiSwagger,
  SiJira,
  SiTrello,
  SiConfluence,
  SiNotion,
  SiAzuredevops,
  SiPowerbi,
  SiTableau,
  SiMicrosoftexcel,
  SiGooglesheets,
  SiMicrosoftoffice,
  SiDiagramsdotnet,
  SiVercel,
  SiRender,
  SiAmazonaws,
  SiGooglecloud,
  SiVite,
  SiFlutter,
  SiDjango,
  SiFastapi,
  SiJupyter,
  SiKaggle,
  SiVisualstudiocode,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { GiOpenBook, GiQuillInk, GiViolin, GiYarn } from 'react-icons/gi';
import {
  Bot,
  BrainCircuit,
  Bug,
  CheckCircle2,
  ClipboardList,
  Code2,
  GitBranch,
  Kanban,
  LayoutGrid,
  Network,
  ShieldCheck,
  Sparkles,
  Video,
  Workflow,
} from 'lucide-react';

export interface IconOption {
  key: string;
  label: string;
}

// List of selectable icon keys used inside the Admin Skills modal
export const SKILL_ICON_OPTIONS: IconOption[] = [
  { key: 'auto', label: 'Auto-detect from Name' },
  { key: 'react', label: 'React / React Native' },
  { key: 'nextjs', label: 'Next.js' },
  { key: 'vuejs', label: 'Vue.js' },
  { key: 'javascript', label: 'JavaScript' },
  { key: 'typescript', label: 'TypeScript' },
  { key: 'java', label: 'Java' },
  { key: 'python', label: 'Python' },
  { key: 'php', label: 'PHP' },
  { key: 'csharp', label: 'C# / .NET' },
  { key: 'cpp', label: 'C++' },
  { key: 'c', label: 'C' },
  { key: 'r', label: 'R Language' },
  { key: 'html', label: 'HTML5' },
  { key: 'css', label: 'CSS3' },
  { key: 'tailwind', label: 'Tailwind CSS' },
  { key: 'nodejs', label: 'Node.js' },
  { key: 'express', label: 'Express.js' },
  { key: 'laravel', label: 'Laravel' },
  { key: 'springboot', label: 'Spring Boot / Spring AI' },
  { key: 'kafka', label: 'Apache Kafka' },
  { key: 'ballerina', label: 'Ballerina' },
  { key: 'mysql', label: 'MySQL' },
  { key: 'mongodb', label: 'MongoDB' },
  { key: 'postgresql', label: 'PostgreSQL' },
  { key: 'supabase', label: 'Supabase' },
  { key: 'firebase', label: 'Firebase' },
  { key: 'rag', label: 'RAG / LLM Orchestration' },
  { key: 'gemini', label: 'Gemini / AI APIs' },
  { key: 'scikitlearn', label: 'Scikit-learn' },
  { key: 'pandas', label: 'Pandas' },
  { key: 'numpy', label: 'NumPy' },
  { key: 'tensorflow', label: 'TensorFlow' },
  { key: 'opencv', label: 'OpenCV' },
  { key: 'jira', label: 'Jira' },
  { key: 'trello', label: 'Trello' },
  { key: 'confluence', label: 'Confluence' },
  { key: 'notion', label: 'Notion' },
  { key: 'azuredevops', label: 'Azure DevOps' },
  { key: 'agile', label: 'Agile / Scrum / Kanban' },
  { key: 'powerbi', label: 'Power BI' },
  { key: 'tableau', label: 'Tableau' },
  { key: 'excel', label: 'Microsoft Excel' },
  { key: 'sheets', label: 'Google Sheets' },
  { key: 'drawio', label: 'Draw.io' },
  { key: 'visio', label: 'MS Visio' },
  { key: 'lucidchart', label: 'Lucidchart' },
  { key: 'camunda', label: 'Camunda' },
  { key: 'requirements', label: 'Requirements & Analysis' },
  { key: 'governance', label: 'IT Governance (ITIL/COBIT)' },
  { key: 'postman', label: 'Postman / API Testing' },
  { key: 'junit', label: 'JUnit / Unit Testing' },
  { key: 'uat', label: 'UAT & Quality Assurance' },
  { key: 'bug', label: 'Defect Lifecycle & Triage' },
  { key: 'selenium', label: 'Test Automation / Selenium' },
  { key: 'swagger', label: 'Swagger / API Contracts' },
  { key: 'figma', label: 'Figma' },
  { key: 'photoshop', label: 'Adobe Photoshop' },
  { key: 'clipchamp', label: 'Clipchamp / Video Editing' },
  { key: 'violin', label: 'Violin' },
  { key: 'poetry', label: 'Poetry / Writing' },
  { key: 'reading', label: 'Reading / Books' },
  { key: 'crochet', label: 'Crochet' },
  { key: 'jupyter', label: 'Jupyter / Kaggle' },
  { key: 'vscode', label: 'VS Code' },
  { key: 'docker', label: 'Docker' },
  { key: 'terraform', label: 'Terraform' },
  { key: 'azure', label: 'Microsoft Azure' },
  { key: 'git', label: 'Git' },
  { key: 'github', label: 'GitHub / GitHub Projects' },
  { key: 'aws', label: 'AWS' },
  { key: 'gcp', label: 'Google Cloud' },
  { key: 'linux', label: 'Linux' },
  { key: 'vercel', label: 'Vercel' },
  { key: 'render', label: 'Render' },
  { key: 'vite', label: 'Vite' },
  { key: 'flutter', label: 'Flutter' },
  { key: 'django', label: 'Django' },
  { key: 'fastapi', label: 'FastAPI' },
];

/**
 * Resolves a human-readable skill name or manual iconKey into a colored brand or domain icon.
 * Falls back to a clean code icon when no specific technology matches.
 */
export function renderSkillIcon(skillName: string, iconKey?: string, size = 28): React.ReactNode {
  const key = (iconKey && iconKey !== 'auto' ? iconKey : skillName).toLowerCase().trim();

  // Frontend & JS ecosystem
  if (key.includes('react')) return <SiReact size={size} className="text-[#61DAFB]" />;
  if (key.includes('next')) return <SiNextdotjs size={size} className="text-white" />;
  if (key.includes('vue')) return <SiVuedotjs size={size} className="text-[#4FC08D]" />;
  if (key.includes('typescript') || key === 'ts') return <SiTypescript size={size} className="text-[#3178C6]" />;
  if (key.includes('javascript') || key.includes('es6') || key === 'js') {
    return <SiJavascript size={size} className="text-[#F7DF1E] rounded-sm" />;
  }
  if (key.includes('html')) return <SiHtml5 size={size} className="text-[#E34F26]" />;
  if (key.includes('css') && !key.includes('tailwind')) return <SiCss3 size={size} className="text-[#1572B6]" />;
  if (key.includes('tailwind')) return <SiTailwindcss size={size} className="text-[#06B6D4]" />;

  // Programming languages
  if (key.includes('csharp') || key.includes('c#')) return <SiCsharp size={size} className="text-[#68217A]" />;
  if (key.includes('.net') || key.includes('dotnet')) return <SiDotnet size={size} className="text-[#512BD4]" />;
  if (key.includes('java') && !key.includes('javascript')) {
    return <FaJava size={size} className="text-[#ED8B00]" />;
  }
  if (key.includes('jdk')) return <SiOpenjdk size={size} className="text-[#ED8B00]" />;
  if (key.includes('python')) return <SiPython size={size} className="text-[#3776AB]" />;
  if (key.includes('php')) return <SiPhp size={size} className="text-[#777BB4]" />;
  if (key.includes('c++') || key.includes('cpp')) return <SiCplusplus size={size} className="text-[#00599C]" />;
  if (key === 'c' || key.startsWith('c ') || key.includes('c language')) {
    return <SiC size={size} className="text-[#A8B9CC]" />;
  }
  if (key === 'r' || key.includes('r language') || key.includes('r studio')) {
    return <SiR size={size} className="text-[#276DC3]" />;
  }

  // Backend & Distributed systems
  if (key.includes('spring')) return <SiSpringboot size={size} className="text-[#6DB33F]" />;
  if (key.includes('laravel')) return <SiLaravel size={size} className="text-[#FF2D20]" />;
  if (key.includes('kafka')) return <SiApachekafka size={size} className="text-slate-200" />;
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

  // Databases
  if (key.includes('mysql')) return <SiMysql size={size} className="text-[#4479A1]" />;
  if (key.includes('mongo')) return <SiMongodb size={size} className="text-[#47A248]" />;
  if (key.includes('postgres')) return <SiPostgresql size={size} className="text-[#4169E1]" />;
  if (key.includes('supabase')) return <SiSupabase size={size} className="text-[#3ECF8E]" />;
  if (key.includes('firebase')) return <SiFirebase size={size} className="text-[#FFCA28]" />;

  // AI & Data Science
  if (key.includes('rag') || key.includes('llm') || key.includes('ollama') || key.includes('agent')) {
    return <Bot size={size} className="text-purple-400" />;
  }
  if (key.includes('gemini') || key.includes('prompt')) {
    return <Sparkles size={size} className="text-sky-400" />;
  }
  if (key.includes('nlp') || key.includes('mining')) {
    return <BrainCircuit size={size} className="text-pink-400" />;
  }
  if (key.includes('scikit')) return <SiScikitlearn size={size} className="text-[#F7931E]" />;
  if (key.includes('pandas')) return <SiPandas size={size} className="text-[#150458] dark:text-indigo-300" />;
  if (key.includes('numpy')) return <SiNumpy size={size} className="text-[#4DABCF]" />;
  if (key.includes('tensorflow')) return <SiTensorflow size={size} className="text-[#FF6F00]" />;
  if (key.includes('opencv')) return <SiOpencv size={size} className="text-[#5C3EE8]" />;

  // Project Management & Agile
  if (key.includes('jira')) return <SiJira size={size} className="text-[#0052CC]" />;
  if (key.includes('trello')) return <SiTrello size={size} className="text-[#0079BF]" />;
  if (key.includes('confluence')) return <SiConfluence size={size} className="text-[#172B4D] dark:text-[#2684FF]" />;
  if (key.includes('notion')) return <SiNotion size={size} className="text-white" />;
  if (key.includes('azure devops') || key.includes('azuredevops') || key.includes('ado')) {
    return <SiAzuredevops size={size} className="text-[#0078D7]" />;
  }
  if (key.includes('agile') || key.includes('scrum') || key.includes('kanban') || key.includes('sprint')) {
    return <Kanban size={size} className="text-emerald-400" />;
  }

  // Business Analysis & BI
  if (key.includes('power bi') || key.includes('powerbi') || key.includes('dax')) {
    return <SiPowerbi size={size} className="text-[#F2C811]" />;
  }
  if (key.includes('tableau')) return <SiTableau size={size} className="text-[#E97627]" />;
  if (key.includes('sheets') || key.includes('google sheet')) {
    return <SiGooglesheets size={size} className="text-[#34A853]" />;
  }
  if (key.includes('excel')) return <SiMicrosoftexcel size={size} className="text-[#217346]" />;
  if (key.includes('visio')) return <SiMicrosoftoffice size={size} className="text-[#3955A3]" />;
  if (key.includes('lucid')) return <LayoutGrid size={size} className="text-[#F97316]" />;
  if (key.includes('camunda')) return <Workflow size={size} className="text-[#FC5D0D]" />;
  if (key.includes('draw') || key.includes('uml')) {
    return <SiDiagramsdotnet size={size} className="text-[#F08705]" />;
  }
  if (key.includes('requirement') || key.includes('elicitation') || key.includes('journey') || key.includes('scope')) {
    return <ClipboardList size={size} className="text-amber-300" />;
  }
  if (key.includes('itil') || key.includes('cobit') || key.includes('governance') || key.includes('risk') || key.includes('audit')) {
    return <ShieldCheck size={size} className="text-cyan-400" />;
  }
  if (key.includes('process') || key.includes('bpm') || key.includes('architecture')) {
    return <Network size={size} className="text-indigo-400" />;
  }

  // QA & Testing
  if (key.includes('postman')) return <SiPostman size={size} className="text-[#FF6C37]" />;
  if (key.includes('junit')) return <SiJunit5 size={size} className="text-[#25A162]" />;
  if (key.includes('selenium')) return <SiSelenium size={size} className="text-[#43B02A]" />;
  if (key.includes('swagger')) return <SiSwagger size={size} className="text-[#85EA2D]" />;
  if (key.includes('bug') || key.includes('defect') || key.includes('triage')) {
    return <Bug size={size} className="text-rose-400" />;
  }
  if (key.includes('uat') || key.includes('sqa') || key.includes('testing') || key.includes('test case')) {
    return <CheckCircle2 size={size} className="text-emerald-400" />;
  }

  // Design, Hobbies, Cloud & Tools
  if (key.includes('violin') || key.includes('music')) {
    return (
      <div
        className="flex items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/25 via-orange-500/20 to-yellow-500/10 border border-amber-400/40 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.25)]"
        style={{ width: size + 6, height: size + 6 }}
      >
        <GiViolin size={Math.round(size * 0.85)} />
      </div>
    );
  }
  if (key.includes('poet') || key.includes('quill') || key.includes('writ')) {
    return (
      <div
        className="flex items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/25 via-purple-500/20 to-indigo-500/10 border border-violet-400/40 text-violet-300 shadow-[0_0_12px_rgba(139,92,246,0.25)]"
        style={{ width: size + 6, height: size + 6 }}
      >
        <GiQuillInk size={Math.round(size * 0.85)} />
      </div>
    );
  }
  if (key.includes('read') || key.includes('book')) {
    return (
      <div
        className="flex items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/25 via-teal-500/20 to-cyan-500/10 border border-emerald-400/40 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.25)]"
        style={{ width: size + 6, height: size + 6 }}
      >
        <GiOpenBook size={Math.round(size * 0.85)} />
      </div>
    );
  }
  if (key.includes('crochet') || key.includes('yarn') || key.includes('knit')) {
    return (
      <div
        className="flex items-center justify-center rounded-lg bg-gradient-to-br from-pink-500/25 via-rose-500/20 to-fuchsia-500/10 border border-pink-400/40 text-pink-300 shadow-[0_0_12px_rgba(236,72,153,0.25)]"
        style={{ width: size + 6, height: size + 6 }}
      >
        <GiYarn size={Math.round(size * 0.85)} />
      </div>
    );
  }
  if (key.includes('clipchamp') || key.includes('video')) {
    return <Video size={size} className="text-violet-400" />;
  }
  if (key.includes('jupyter')) return <SiJupyter size={size} className="text-[#F37626]" />;
  if (key.includes('kaggle')) return <SiKaggle size={size} className="text-[#20BEFF]" />;
  if (key.includes('vscode') || key.includes('vs code')) {
    return <SiVisualstudiocode size={size} className="text-[#007ACC]" />;
  }
  if (key.includes('figma')) return <SiFigma size={size} className="text-[#F24E1E]" />;
  if (key.includes('photoshop') || key === 'ps') {
    return <SiAdobephotoshop size={size} className="text-[#31A8FF]" />;
  }
  if (key.includes('docker')) return <SiDocker size={size} className="text-[#2496ED]" />;
  if (key.includes('terraform')) return <SiTerraform size={size} className="text-[#7B42BC]" />;
  if (key.includes('azure')) return <SiMicrosoftazure size={size} className="text-[#0078D4]" />;
  if (key.includes('github')) return <SiGithub size={size} className="text-white" />;
  if (key.includes('git')) return <SiGit size={size} className="text-[#F05032]" />;
  if (key.includes('aws') || key.includes('amazon')) return <SiAmazonaws size={size} className="text-[#FF9900]" />;
  if (key.includes('gcp') || key.includes('google cloud')) return <SiGooglecloud size={size} className="text-[#4285F4]" />;
  if (key.includes('linux')) return <SiLinux size={size} className="text-[#FCC624]" />;
  if (key.includes('vercel')) return <SiVercel size={size} className="text-white" />;
  if (key.includes('render')) return <SiRender size={size} className="text-[#46E3B7]" />;
  if (key.includes('vite')) return <SiVite size={size} className="text-[#646CFF]" />;
  if (key.includes('flutter')) return <SiFlutter size={size} className="text-[#02569B]" />;
  if (key.includes('django')) return <SiDjango size={size} className="text-[#092E20]" />;
  if (key.includes('fastapi')) return <SiFastapi size={size} className="text-[#009688]" />;
  if (key.includes('ci/cd') || key.includes('pipeline')) {
    return <GitBranch size={size} className="text-purple-400" />;
  }

  // Default fallback icon for any custom tool or skill
  return <Code2 size={size} className="text-purple-400" />;
}
