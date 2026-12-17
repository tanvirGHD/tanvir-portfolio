'use client';
import { useEffect, useState } from 'react';
import { readLocalImage } from '@/lib/localImages';

export default function LocalImage({ type, id, title, field = 'image', src, alt, className }) {
  const [local, setLocal] = useState('');
  useEffect(() => {
    setLocal(readLocalImage(type, id, field) || (title ? readLocalImage(type, title, field) : '') || '');
  }, [type, id, title, field]);
  if (!local && !src) return null;
  return <img className={className} src={local || src} alt={alt || title || 'Image'} loading="lazy" decoding="async" />;
}
