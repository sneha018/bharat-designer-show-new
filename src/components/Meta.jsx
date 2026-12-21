import { useEffect } from 'react';

const DEFAULT_META = {
  title: 'Bharat Designer Show | The Pinnacle of Indian Fashion',
  description:
    "Experience the fusion of heritage and avant-garde at the Bharat Designer Show. Discover visionary designers, view the schedule, and get your tickets for India's premier fashion event.",
  keywords:
    'indian fashion, designer show, couture, fashion week, bharat designer show, new delhi fashion',
  verification: 'WBbtCXvCIW1gjw95GHBUr37_0K7IYSQHbutA-J3NPbE',
};

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const Meta = ({
  title = DEFAULT_META.title,
  description = DEFAULT_META.description,
  keywords = DEFAULT_META.keywords,
}) => {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'google-site-verification', DEFAULT_META.verification);
  }, [title, description, keywords]);

  return null;
};

export default Meta;