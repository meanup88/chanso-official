import { ContactBanner, Heading, PageIntro } from './components';
import { serviceArea } from './data/company';
import { websiteDevelopmentPath } from './routes';

export function WebsiteDevelopment({ base }: { base: string }) {
  return <>
    <PageIntro label="CHANSO Technologies" title="Website development in Nagpur">
      We build responsive business and portfolio websites for organisations in Nagpur and across Vidarbha. Start with what your visitors need to find, read or do.
    </PageIntro>
    <div className="wrap content-section">
      <section className="panel detail-panel">
        <h2>What we can build</h2>
        <p>A company website can explain services and make it easy to enquire. A portfolio site can give visitors a closer look at your work, with project pages, images and a clear path to contact you.</p>
        <p>If people need to sign in, edit records or complete a recurring workflow, we can scope a <a className="text-link inline-link" href={base + 'divisions/technologies/'}>custom web application</a> with you.</p>
      </section>
      <section className="ancillary">
        <Heading title="What to prepare for a website project" />
        <div className="three-col">
          <article className="panel"><h3>Audience and enquiries</h3><p>List the services you want to explain, who you serve and how you want people to contact you. Include the questions customers ask most often.</p></article>
          <article className="panel"><h3>Content and ownership</h3><p>Gather your logo, photos you can publish and any existing pages. Confirm who controls the domain and who will update the site after launch.</p></article>
          <article className="panel"><h3>Launch checks</h3><p>Review the draft on mobile and desktop. Test your contact links, check how pages appear when shared and agree which changes you’ll need after launch.</p></article>
        </div>
      </section>
      <section className="panel detail-panel ancillary">
        <h2>A website you can explore</h2>
        <p>The DemonKlin concept site introduces an original fantasy world and outlines a proposed playable prototype. The case study links to both the published website and its source.</p>
        <a className="text-link" href={base + 'work/demonklin/'}>See the DemonKlin website case study</a>
      </section>
    </div>
    <ContactBanner base={base} />
  </>;
}

export function RegionalServices({ base }: { base: string }) {
  return <>
    <PageIntro label="Where we work" title="Digital services in Nagpur and Vidarbha">
      CHANSO Technology Group is based in Nagpur, Maharashtra. We work remotely with businesses and independent creators across Vidarbha.
    </PageIntro>
    <div className="wrap content-section">
      <section className="panel detail-panel">
        <h2>Working with businesses across Vidarbha</h2>
        <p>From our base in {serviceArea.city}, we welcome remote enquiries from {serviceArea.otherDistricts.slice(0, -1).join(', ')} and {serviceArea.otherDistricts.at(-1)}.</p>
        <p>Tell us where your business operates, which customers you serve and what you want to improve. We can agree the project scope, share drafts and walk through the finished work remotely.</p>
      </section>
      <section className="ancillary">
        <Heading title="Where to start" />
        <div className="three-col">
          <article className="panel"><h3>Reach customers online</h3><p>Start with a site that explains what you offer, then plan content around the questions people ask before getting in touch.</p><a className="text-link" href={base + websiteDevelopmentPath}>Website development</a><br /><a className="text-link" href={base + 'divisions/digital/'}>Digital and social media marketing</a></article>
          <article className="panel"><h3>Improve a business workflow</h3><p>Describe a task your team repeats, the tools you use and where handoffs slow down. That gives us a starting point for a software project.</p><a className="text-link" href={base + 'divisions/technologies/'}>Software and web applications</a></article>
          <article className="panel"><h3>Explore AI and automation</h3><p>Bring a specific problem and a few representative examples. We can discuss whether a small research prototype would answer your questions.</p><a className="text-link" href={base + 'divisions/ai-labs/'}>AI and machine learning research</a></article>
        </div>
      </section>
    </div>
    <ContactBanner base={base} />
  </>;
}
