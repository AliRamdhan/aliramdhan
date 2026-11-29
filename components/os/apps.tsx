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
    size: { w: 640, h: 600 },
    pos: { x: "20%", y: "6%" },
    Component: AboutApp,
  },
  projects: {
    title: "Projects",
    icon: LuFolderKanban,
    size: { w: 900, h: 600 },
    pos: { x: "16%", y: "9%" },
    Component: ProjectsApp,
  },
  experience: {
    title: "Experience",
    icon: LuBriefcase,
    size: { w: 640, h: 620 },
    pos: { x: "34%", y: "5%" },
    Component: ExperienceApp,
  },
  stack: {
    title: "Stack",
    icon: LuLayers,
    size: { w: 620, h: 560 },
    pos: { x: "40%", y: "12%" },
    Component: StackApp,
  },
  education: {
    title: "Education",
    icon: LuGraduationCap,
    size: { w: 600, h: 600 },
    pos: { x: "28%", y: "10%" },
    Component: EducationApp,
  },
  contact: {
    title: "Contact",
    icon: LuMail,
    size: { w: 560, h: 640 },
    pos: { x: "46%", y: "7%" },
    Component: ContactApp,
  },
  settings: {
    title: "Settings",
    icon: LuSettings,
    size: { w: 480, h: 470 },
    pos: { x: "52%", y: "14%" },
    Component: SettingsApp,
  },
};
