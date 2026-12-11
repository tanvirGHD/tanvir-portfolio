import { Filter } from '@/components/Filter';
import { getContent } from '@/lib/content';
export const dynamic = 'force-dynamic';

export default async function Page() {
  const d = await getContent();
  return <section><h1>Skills and tools</h1><Filter items={d.skills} field="group" kind="skills" /></section>;
}
