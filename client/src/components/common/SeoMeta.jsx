import { Helmet } from 'react-helmet-async';

export default function SeoMeta({ title, description }) {
  return (
    <Helmet>
      <title>{title ? `${title} | BlogIT !` : 'BlogIT !'}</title>
      {description && <meta name="description" content={description} />}
    </Helmet>
  );
}
