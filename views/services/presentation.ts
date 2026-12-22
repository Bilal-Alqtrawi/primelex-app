import {
  BadgeCheck,
  Banknote,
  Boxes,
  ClipboardList,
  Cog,
  FileText,
  Network,
  RadioTower,
  Route,
  ScanSearch,
  Stamp,
  Zap,
  Blocks,
  Briefcase,
  Building2,
  Code,
  Copyright,
  Ellipsis,
  Factory,
  FileCheck2,
  Globe,
  Handshake,
  HardHat,
  House,
  KeyRound,
  Landmark,
  Laptop,
  Lightbulb,
  Map,
  MessagesSquare,
  Package,
  Palette,
  PenTool,
  Plane,
  Rocket,
  ShieldCheck,
  Store,
  type LucideIcon,
} from "lucide-react";
import { Patent, Registered, Trademark } from "@/components/icons/LegalMarks";
import type { ServiceSlug } from "@/lib/routes";

interface Presentation {
  photo: string;
  /** Same order as `types` in the service's JSON file. */
  typeIcons: LucideIcon[];
  /** Same order as `people`. */
  peopleIcons: LucideIcon[];
  /** For each entry in `questions`, the position of the service whose description answers it. */
  faq: number[];
  /** Highlighted services, by position across all groups. */
  topics: { id: number; Icon: LucideIcon }[];
  /** Same order as `items` on the overview pages (projects, construction, litigation). */
  itemIcons?: LucideIcon[];
  /** Same order as `reasons`, when the page has them. */
  reasonIcons?: LucideIcon[];
}

export const PRESENTATION: Record<ServiceSlug, Presentation> = {
  "intellectual-property": {
    photo: "/registry-entrance.webp",
    typeIcons: [Trademark, PenTool, Patent, Package, Palette, Code, Factory, KeyRound, Ellipsis],
    peopleIcons: [Rocket, Lightbulb, Building2],
    faq: [0, 1, 4, 6, 7],
    topics: [
      { id: 0, Icon: Trademark },
      { id: 3, Icon: Copyright },
      { id: 7, Icon: ShieldCheck },
    ],
    reasonIcons: [ScanSearch, Stamp, ShieldCheck, Registered],
  },
  projects: {
    photo: "/registry-riyadh.webp",
    typeIcons: [],
    faq: [],
    topics: [],
    itemIcons: [Network, Landmark, Cog, Handshake, BadgeCheck],
    /** Sectors: energy, telecommunications, infrastructure. */
    peopleIcons: [Zap, RadioTower, Route],
  },
  "construction-law": {
    photo: "/registry-facade.webp",
    typeIcons: [],
    peopleIcons: [],
    faq: [],
    topics: [],
    itemIcons: [FileText, Landmark, ClipboardList, Stamp, Boxes],
  },
  litigation: {
    photo: "/registry-entrance.webp",
    typeIcons: [],
    faq: [],
    topics: [],
    itemIcons: [Briefcase, Landmark, Trademark, HardHat, Handshake],
    peopleIcons: [Building2, Banknote, HardHat, Trademark],
  },
  "real-estate-registry": {
    photo: "/registry-riyadh.webp",
    typeIcons: [Map, House, Building2, Blocks, Store, HardHat, Ellipsis],
    peopleIcons: [House, Building2, Landmark],
    faq: [1, 2, 19, 11, 18],
    topics: [
      { id: 11, Icon: KeyRound },
      { id: 21, Icon: MessagesSquare },
      { id: 26, Icon: FileCheck2 },
    ],
  },
  "market-entry": {
    photo: "/registry-facade.webp",
    typeIcons: [Laptop, Store, Factory, Briefcase, HardHat, Plane, Ellipsis],
    peopleIcons: [Globe, Rocket, Building2],
    faq: [0, 2, 3, 6, 7],
    topics: [
      { id: 0, Icon: Globe },
      { id: 1, Icon: Building2 },
      { id: 6, Icon: Handshake },
    ],
  },
};
