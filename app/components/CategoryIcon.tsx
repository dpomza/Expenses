import {
  Utensils, Car, Film, ShoppingBag, FileText, Box,
  Zap, Heart, Home, Music, Plane, Coffee,
  Gift, Star, Briefcase, Gamepad2, Book, Wifi,
  Activity, Anchor, Aperture, Award, Camera,
  Cpu, Database, Feather, Globe, Layers,
  LucideProps,
} from "lucide-react";
import { ElementType } from "react";

const MAP: Record<string, ElementType> = {
  utensils:    Utensils,
  car:         Car,
  film:        Film,
  "shopping-bag": ShoppingBag,
  "file-text": FileText,
  box:         Box,
  zap:         Zap,
  heart:       Heart,
  home:        Home,
  music:       Music,
  plane:       Plane,
  coffee:      Coffee,
  gift:        Gift,
  star:        Star,
  briefcase:   Briefcase,
  "gamepad-2": Gamepad2,
  book:        Book,
  wifi:        Wifi,
  activity:    Activity,
  anchor:      Anchor,
  aperture:    Aperture,
  award:       Award,
  camera:      Camera,
  cpu:         Cpu,
  database:    Database,
  feather:     Feather,
  globe:       Globe,
  layers:      Layers,
};

interface Props extends LucideProps {
  icon: string;
}

export default function CategoryIcon({ icon, ...props }: Props) {
  const Icon = MAP[icon] ?? Box;
  return <Icon {...props} />;
}
