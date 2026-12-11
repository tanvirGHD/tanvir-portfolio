import { Timeline } from '@/components/Lists';
import { getContent } from '@/lib/content';
export const dynamic = 'force-dynamic';

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  return <>
    <section><h1>About me</h1><p className="lead">{me.intro}</p></section>
    <section><h2>Experience</h2><Timeline items={d.experience} /></section>
    <section><h2>Education</h2><Timeline items={d.education} /></section>
    <section><h2>Achievements</h2>{d.achievements.map(a => <div key={a.id} className="row"><div>{a.image && <img src={a.image} alt={a.title} />}</div><div><h3>{a.title}</h3><p>{a.description}</p></div></div>)}</section></>;
}
