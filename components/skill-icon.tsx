import {
  Boxes,
  Cpu,
  Database,
  Flame,
  Image as ImageIcon,
  Layers,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiAppwrite,
  SiDart,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiSqlite,
  SiStrapi,
  SiSupabase,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import type { SkillIconKey } from "@/data/skills";

interface SkillIconProps {
  iconKey: SkillIconKey;
  className?: string;
}

export function SkillIcon({ iconKey, className = "h-4 w-4" }: SkillIconProps) {
  switch (iconKey) {
    case "flutter":
      return <SiFlutter className={className} aria-hidden="true" />;
    case "dart":
      return <SiDart className={className} aria-hidden="true" />;
    case "bloc":
      return <Workflow className={className} aria-hidden="true" />;
    case "cubit":
      return <Boxes className={className} aria-hidden="true" />;
    case "provider":
      return <Layers className={className} aria-hidden="true" />;
    case "firebase":
      return <SiFirebase className={className} aria-hidden="true" />;
    case "firestore":
      return <Flame className={className} aria-hidden="true" />;
    case "supabase":
      return <SiSupabase className={className} aria-hidden="true" />;
    case "appwrite":
      return <SiAppwrite className={className} aria-hidden="true" />;
    case "imagekit":
      return <ImageIcon className={className} aria-hidden="true" />;
    case "hive":
      return <Database className={className} aria-hidden="true" />;
    case "sqlite":
      return <SiSqlite className={className} aria-hidden="true" />;
    case "strapi":
      return <SiStrapi className={className} aria-hidden="true" />;
    case "gemini":
      return <SiGooglegemini className={className} aria-hidden="true" />;
    case "firebase-ai":
      return <Sparkles className={className} aria-hidden="true" />;
    case "chatgpt":
      return <RiOpenaiFill className={className} aria-hidden="true" />;
    case "git":
      return <SiGit className={className} aria-hidden="true" />;
    case "github":
      return <SiGithub className={className} aria-hidden="true" />;
    case "vscode":
      return <VscVscode className={className} aria-hidden="true" />;
    case "antigravity":
      return <Cpu className={className} aria-hidden="true" />;
    case "trae":
      return <Terminal className={className} aria-hidden="true" />;
  }
}
