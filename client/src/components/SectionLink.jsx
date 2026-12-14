import { Link, useLocation } from 'react-router-dom';

/**
 * Link to a home-page section. On the home page it is a plain anchor
 * (native smooth scroll); elsewhere it routes to "/#id".
 */
export default function SectionLink({ id, children, className, onClick, ...rest }) {
  const { pathname } = useLocation();
  if (pathname === '/') {
    return (
      <a href={`#${id}`} className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={{ pathname: '/', hash: `#${id}` }} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
