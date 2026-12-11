import { Services } from '@/components/Lists';
import { getContent } from '@/lib/content';
export const dynamic = 'force-dynamic';

export default async function Page() {
  const d = await getContent();
  return <section><h1>Services</h1><Services items={d.services} /></section>;
}
