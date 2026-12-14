import {
  ShoppingBag, LayoutTemplate, CodeXml, Megaphone, Image, Clapperboard, ShoppingCart,
  MousePointerClick, Target, Sparkles, Briefcase, Palette, Braces, Smartphone, Store,
  MessagesSquare, CalendarCheck, LifeBuoy,
} from 'lucide-react';

const icons = {
  ShoppingBag, LayoutTemplate, CodeXml, Megaphone, Image, Clapperboard, ShoppingCart,
  MousePointerClick, Target, Sparkles, Briefcase, Palette, Braces, Smartphone, Store,
  MessagesSquare, CalendarCheck, LifeBuoy,
};

/** Render a lucide icon by name (names are referenced from the data files). */
export default function Icon({ name, ...props }) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp aria-hidden="true" {...props} />;
}
