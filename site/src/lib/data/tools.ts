import {
  Megaphone,
  BarChart3,
  Palette,
  Sparkles,
  Bot,
  LineChart,
  Clapperboard,
  NotebookText,
  LayoutDashboard,
  HardDrive,
  type LucideIcon,
} from "lucide-react";

export interface Tool {
  name: string;
  icon: LucideIcon;
}

export const tools: Tool[] = [
  { name: "Meta Ads", icon: Megaphone },
  { name: "Google Analytics", icon: BarChart3 },
  { name: "Canva", icon: Palette },
  { name: "Claude", icon: Sparkles },
  { name: "ChatGPT", icon: Bot },
  { name: "Metricool", icon: LineChart },
  { name: "CapCut", icon: Clapperboard },
  { name: "Notion", icon: NotebookText },
  { name: "Business Suite", icon: LayoutDashboard },
  { name: "Google Drive", icon: HardDrive },
];
