import React from 'react';
import {
  Wrench,
  Network,
  ShieldAlert,
  FileCode,
  LayoutTemplate,
  FileSpreadsheet,
  Cpu,
  BrainCircuit,
  FileText,
  Globe,
  BookOpen,
  Radio,
  Lock,
  HelpCircle,
  Linkedin,
  Github,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Calendar,
  Award,
  ChevronRight,
  Terminal,
  Menu,
  X,
  ArrowUpRight,
  MessageSquare,
  Send,
  Check,
  Download,
  RefreshCw,
  Play,
  Sparkles,
  Server,
  Activity,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

// Dynamic map for easy lookup
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Wrench,
  Network,
  ShieldAlert,
  FileCode,
  LayoutTemplate,
  FileSpreadsheet,
  Cpu,
  BrainCircuit,
  FileText,
  Globe,
  BookOpen,
  Radio,
  Lock,
  HelpCircle,
  Linkedin,
  Github,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Calendar,
  Award,
  ChevronRight,
  Terminal,
  Menu,
  X,
  ArrowUpRight,
  MessageSquare,
  Send,
  Check,
  Download,
  RefreshCw,
  Play,
  Sparkles,
  Server,
  Activity,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  AlertTriangle
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const LucideIcon: React.FC<LucideIconProps> = ({ name, className = '', size = 24 }) => {
  const IconComponent = iconMap[name] || HelpCircle;
  return <IconComponent className={className} size={size} />;
};

// Custom SVG icon for TikTok since Lucide doesn't always contain it
export const TikTokIcon: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 24 }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={{ width: size, height: size }}
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.18 1.13 1.2 2.7 1.94 4.41 2.06v3.91c-1.74-.01-3.47-.49-4.96-1.39v7.22c.03 1.51-.43 3.01-1.33 4.22a7.616 7.616 0 0 1-5.12 3.19c-1.57.24-3.19.04-4.66-.57a7.712 7.712 0 0 1-4.22-4.14c-.69-1.54-.78-3.27-.27-4.87A7.72 7.72 0 0 1 5.37 9.3c1.78-.96 3.93-.98 5.73-.06v4.06a3.67 3.67 0 0 0-2.31-.47c-.82.08-1.59.51-2.09 1.18a3.774 3.774 0 0 0-.6 2.41c.14.85.64 1.6 1.37 2.03.74.45 1.63.53 2.44.22a3.712 3.712 0 0 0 2.19-2.31c.16-.54.21-1.11.2-1.67V0h.22z" />
    </svg>
  );
};
