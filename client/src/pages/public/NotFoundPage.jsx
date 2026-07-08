import { Link } from 'react-router-dom';
import SeoMeta from '../../components/common/SeoMeta';
import Reveal from '../../components/common/Reveal';

export default function NotFoundPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <SeoMeta title="404 - Not Found" />
      <Reveal>
        <h1 className="sketch-heading text-8xl text-dark-400 mb-4">404</h1>
        <p className="text-dark-400 mb-6">Page not found.</p>
      </Reveal>
      <Link to="/" className="text-blue-400 hover:underline">Go home</Link>
    </div>
  );
}
