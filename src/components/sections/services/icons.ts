// Lucide icons named in each service's `icon` frontmatter field.
import {
  BookOpen,
  ChartColumn,
  Hammer,
  Handshake,
  House,
  KeyRound,
  Tag,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

const SERVICE_ICONS: Record<string, LucideIcon> = {
  BookOpen,
  ChartColumn,
  Hammer,
  House,
  KeyRound,
  Tag,
  TrendingUp,
};

export function serviceIcon(name: string): LucideIcon {
  return SERVICE_ICONS[name] ?? Handshake;
}
