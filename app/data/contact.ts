import { LucideIcon, Mail } from "lucide-react";
import { IconType } from "react-icons";
import { SiWhatsapp } from "react-icons/si";
import { FaLinkedin, FaGithub } from "react-icons/fa6";

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon | IconType;
};

export const contactLinks: ContactLink[] = [
  {
    label: "Correo",
    value: "uriel.almaguerars@hotmail.com",
    href: "mailto:uriel.almaguerars@hotmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/urielalmaguerars",
    href: "https://github.com/urielalmaguerars",
    icon: FaGithub,
  },
    {
    label: "Whatsapp",
    value: "Da vida a tus ideas en el mundo digital",
    href: "https://wa.me/528126339535",
    icon: SiWhatsapp,
  },
];