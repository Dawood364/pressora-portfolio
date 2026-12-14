import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${siteConfig.brandName}, back to home`}>
      <img src={siteConfig.logoSmall} alt="" width="36" height="36" className="h-9 w-9 rounded-full transition-transform duration-500 group-hover:rotate-[20deg]" />
      <span className="font-display text-xl font-semibold tracking-tight">{siteConfig.brandName}</span>
    </Link>
  );
}
