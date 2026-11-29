"use client";

import type { IconType } from "react-icons";
import {
  LuBriefcase,
  LuFolderKanban,
  LuGraduationCap,
  LuLayers,
  LuMail,
  LuSettings,
  LuUser,
} from "react-icons/lu";
import { AboutApp } from "./apps/AboutApp";
import { ContactApp } from "./apps/ContactApp";
import { EducationApp } from "./apps/EducationApp";
import { ExperienceApp } from "./apps/ExperienceApp";
import { ProjectsApp } from "./apps/ProjectsApp";
import { SettingsApp } from "./apps/SettingsApp";
import { StackApp } from "./apps/StackApp";
import type { AppId } from "./os-store";

export type AppDef = {
  title: string;
  icon: IconType;
  /** Tailwind gradient classes for the app tile. */
  tint: string;
  /** Default window size (px) and position (% of the desktop). */
  size: { w: number; h: number };
  pos: { x: string; y: string };
  Component: React.ComponentType;
};

export const appOrder: AppId[] = ["about", "projects", "experience", "stack", "education", "contact", "settings"];

export const apps: Record<AppId, AppDef> = {
  about: {
    title: "About",
    icon: LuUser,
    tint: "from-violet-500 to-fuchsia-500",
    size: { w: 640, h: 600 },
    pos: { x: "20%", y: "6%" },
    Component: AboutApp,
  },
  projects: {
    title: "Projects",
    icon: LuFolderKanban,
    tint: "from-cyan-400 to-blue-600",
    size: { w: 900, h: 600 },
    pos: { x: "16%", y: "9%" },
    Component: ProjectsApp,
  },
  experience: {
    title: "Experience",
    icon: LuBriefcase,
    tint: "from-amber-400 to-orange-600",
    size: { w: 640, h: 620 },
    pos: { x: "34%", y: "5%" },
    Component: ExperienceApp,
  },
  stack: {
    title: "Stack",
    icon: LuLayers,
    tint: "from-emerald-400 to-teal-600",
    size: { w: 620, h: 560 },
    pos: { x: "40%", y: "12%" },
    Component: StackApp,
  },
  education: {
    title: "Education",
    icon: LuGraduationCap,
    tint: "from-rose-400 to-pink-600",
    size: { w: 600, h: 600 },
    pos: { x: "28%", y: "10%" },
    Component: EducationApp,
  },
  contact: {
    title: "Contact",
    icon: LuMail,
    tint: "from-sky-400 to-indigo-600",
    size: { w: 560, h: 640 },
    pos: { x: "46%", y: "7%" },
    Component: ContactApp,
  },
  settings: {
    title: "Settings",
    icon: LuSettings,
    tint: "from-zinc-400 to-zinc-700",
    size: { w: 480, h: 470 },
    pos: { x: "52%", y: "14%" },
    Component: SettingsApp,
  },
};
