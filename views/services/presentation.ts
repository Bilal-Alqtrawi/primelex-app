import {
  Blocks, Briefcase, Building2, ClipboardList, Code, Copyright, Ellipsis, Factory, FileBadge, FileCheck2,
  Globe, Handshake, HardHat, House, KeyRound, Landmark, Laptop, Lightbulb, Map, MessagesSquare, Package, Palette,
  PenTool, Plane, Rocket, Ruler, ShieldCheck, Store, TrendingUp, Truck, type LucideIcon,
} from "lucide-react";
import { Trademark } from "@/components/icons/LegalMarks";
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
}

export const PRESENTATION: Record<ServiceSlug, Presentation> = {
  "intellectual-property": {
    photo: "/registry-entrance.webp",
    typeIcons: [Trademark, PenTool, FileBadge, Package, Palette, Code, Ellipsis],
    peopleIcons: [Rocket, Lightbulb, Building2],
    faq: [0, 1, 4, 6, 7],
    topics: [{ id: 0, Icon: Trademark }, { id: 3, Icon: Copyright }, { id: 7, Icon: ShieldCheck }],
  },
  "construction-law": {
    photo: "/registry-facade.webp",
    typeIcons: [Building2, HardHat, Blocks, Ruler, Truck, TrendingUp, Ellipsis],
    peopleIcons: [Landmark, HardHat, TrendingUp],
    faq: [1, 3, 4, 5, 7],
    topics: [{ id: 1, Icon: FileCheck2 }, { id: 4, Icon: ClipboardList }, { id: 8, Icon: MessagesSquare }],
  },
  "real-estate-registry": {
    photo: "/registry-riyadh.webp",
    typeIcons: [Map, House, Building2, Blocks, Store, HardHat, Ellipsis],
    peopleIcons: [House, Building2, Landmark],
    faq: [1, 2, 19, 11, 18],
    topics: [{ id: 11, Icon: KeyRound }, { id: 21, Icon: MessagesSquare }, { id: 26, Icon: FileCheck2 }],
  },
  "market-entry": {
    photo: "/registry-facade.webp",
    typeIcons: [Laptop, Store, Factory, Briefcase, HardHat, Plane, Ellipsis],
    peopleIcons: [Globe, Rocket, Building2],
    faq: [0, 2, 3, 6, 7],
    topics: [{ id: 0, Icon: Globe }, { id: 1, Icon: Building2 }, { id: 6, Icon: Handshake }],
  },
};
