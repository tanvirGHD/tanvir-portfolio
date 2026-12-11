import { Contact } from '@/components/ContactForm';
import { getContent } from '@/lib/content';
export const dynamic = 'force-dynamic';

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  return <section><h1>Let’s talk</h1><Contact me={me} /></section>;
}
