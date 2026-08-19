// app/data/skills.ts
import { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiDotnet,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiGit,
  SiArduino,
  SiUnrealengine,
  SiDatabricks,
  SiFigma,
  SiPhoton,
  SiEffect,
  SiDavinciresolve,
  SiCanvas,
  SiGoogleads,
  SiGooglecloud,
  SiHostinger,
  SiShopify,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Search, Globe } from "lucide-react";

export type Skill = {
  name: string;
  icon: IconType | typeof Search;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Desarrollo",
    skills: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: ".NET", icon: SiDotnet },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "SQL Server", icon: SiDatabricks },
      { name: "Git", icon: SiGit },
      { name: "Arduino", icon: SiArduino },
      { name: "Unreal Engine", icon: SiUnrealengine },
    ],
  },
  {
    title: "Diseño & Multimedia",
    skills: [
      { name: "Figma", icon: SiFigma },
      { name: "After Effects", icon: SiEffect },
      { name: "Photoshop", icon: SiPhoton },
      { name: "DaVinci Resolve", icon: SiDavinciresolve },
      { name: "Canva", icon: SiCanvas },
    ],
  },
  {
    title: "Marketing & Despliegue",
    skills: [
      { name: "SEO", icon: Search },
      { name: "Google Ads", icon: SiGoogleads },
      { name: "Google Cloud", icon: SiGooglecloud },
      { name: "Hostinger", icon: SiHostinger },
      { name: "Dominios (DNS)", icon: Globe },
    ],
  },
  {
    title: "Herramientas",
    skills: [
      { name: "Shopify", icon: SiShopify },
      { name: "VS Code", icon: VscVscode },
    ],
  },
];