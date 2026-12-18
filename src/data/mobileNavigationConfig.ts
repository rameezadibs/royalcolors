import {
  Box,
  Building2,
  Gift,
  House,
  Layers,
  LucideIcon,
  Palette,
  Printer,
  Signpost,
  Sparkles,
  Store,
} from "lucide-react";

export type MobileDivisionId =
  | "home"
  | "design-print"
  | "gifts-packs"
  | "sign-brand"
  | "exhibitions";

export interface MobileDivisionConfig {
  id: MobileDivisionId;
  label: string;
  sheetHeading: string;
  sheetDescription: string;
  icon: LucideIcon;
  accent: string;
  activeTextColor: string;
  serviceIds: string[];
}

export const MOBILE_DIVISIONS: MobileDivisionConfig[] = [
  {
    id: "home",
    label: "Home",
    sheetHeading: "Home",
    sheetDescription: "Return to the Royal Colors studio overview.",
    icon: House,
    accent: "#E52B38",
    activeTextColor: "#C81E2B",
    serviceIds: [],
  },
  {
    id: "design-print",
    label: "Design & Print",
    sheetHeading: "Design & Print",
    sheetDescription:
      "Creative ideas transformed into exceptional printed experiences.",
    icon: Printer,
    accent: "#2857B8",
    activeTextColor: "#2857B8",
    serviceIds: ["designing", "printing"],
  },
  {
    id: "gifts-packs",
    label: "Gifts & Packs",
    sheetHeading: "Gifts & Packaging",
    sheetDescription:
      "Thoughtfully crafted merchandise and packaging that make brands memorable.",
    icon: Gift,
    accent: "#F39A24",
    activeTextColor: "#B86B09",
    serviceIds: ["corporate-gifts", "packaging"],
  },
  {
    id: "sign-brand",
    label: "Sign & Brand",
    sheetHeading: "Signage & Branding",
    sheetDescription:
      "Transforming everyday spaces, surfaces and vehicles into distinctive brand experiences.",
    icon: Signpost,
    accent: "#E52B38",
    activeTextColor: "#C81E2B",
    serviceIds: ["signage", "glass-frosting", "office-vehicle-branding"],
  },
  {
    id: "exhibitions",
    label: "Exhibitions",
    sheetHeading: "Exhibitions & Kiosks",
    sheetDescription:
      "Creating physical brand experiences through custom-built exhibition stands and retail kiosks.",
    icon: Store,
    accent: "#38A64A",
    activeTextColor: "#278236",
    serviceIds: ["exhibition-stands-mall-kiosks"],
  },
];

export const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  designing: Palette,
  printing: Printer,
  "corporate-gifts": Gift,
  packaging: Box,
  signage: Signpost,
  "exhibition-stands-mall-kiosks": Store,
  "glass-frosting": Sparkles,
  "office-vehicle-branding": Building2,
};

export function getDivisionForServiceId(serviceId: string): MobileDivisionId {
  const match = MOBILE_DIVISIONS.find((div) =>
    div.serviceIds.includes(serviceId)
  );
  return match ? match.id : "home";
}

export const FALLBACK_SERVICE_ICON = Layers;
