import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta({ title: 'Page not found | Pressora', path: '/404' });
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-display text-[8rem] font-semibold leading-none text-accent sm:text-[12rem]">404</p>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">This page doesn&apos;t exist.</h1>
      <p className="mt-4 text-muted">The link may be broken or the page may have moved.</p>
      <Link to="/" className="btn-primary mt-10"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
    </section>
  );
}
