'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import tanvirPhoto from '@/assets/tanvir.png';
import { readLocalImage } from '@/lib/localImages';

// His photo, exactly as provided: CMS upload wins, then a locally saved
// admin photo, then the photo bundled with the repo.
export default function ProfilePhoto({ me = {}, className = '' }) {
  const [local, setLocal] = useState('');
  useEffect(() => {
    const saved = typeof me.photo === 'string' && (/^https:\/\//i.test(me.photo) || me.photo.startsWith('/uploads/'));
    if (!saved) setLocal(readLocalImage('profile', me.id, 'photo') || readLocalImage('profile', me.name, 'photo') || '');
  }, [me.id, me.name, me.photo]);

  const uploaded = typeof me.photo === 'string' && (/^https:\/\//i.test(me.photo) || me.photo.startsWith('/uploads/'));
  const src = uploaded ? me.photo : local || tanvirPhoto;
  return (
    <figure className={`portrait ${className}`}>
      <Image src={src} alt={me.name || 'Tanvir Ahammad'} fill priority
        sizes="(max-width: 860px) 100vw, 380px" />
    </figure>
  );
}
