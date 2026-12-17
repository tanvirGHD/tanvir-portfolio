import Shell from '@/components/Shell';
import { summarize } from '@/lib/summary';
import { Contact } from '@/components/ContactForm';
import { getContent } from '@/lib/content';
import { SectionBlocks } from '@/components/Blocks';
import { withSlugs } from '@/lib/slug';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Contact',
  description: 'Contact Tanvir Ahammad about a Shopify, Squarespace or full-stack project.'
};

export default async function Page() {
  const d = await getContent();
  const me = d.profile[0] || {};
  return (
    <Shell me={me} projects={withSlugs(d.projects)} summary={summarize(d)}>
      <div className="contact-cta">
        <p className="mono page-label">Let’s build something</p>
        <h1>Have a store, site or product in mind?</h1>
        <p>Send the details and I’ll reply with next steps.</p>
      </div>
      <Contact me={me} />
      <SectionBlocks blocks={d.blocks} section="contact" />
    </Shell>
  );
}
