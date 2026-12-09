// schema.org data for the CV page: who the site is about, in the form search engines and AI crawlers read.
import { HEADLINE, PITCH, LINKS, JOBS, SKILLS, EDUCATION, LANGUAGES } from './content.mjs';

const NAME = 'Zvonimir Planinić';
const id = (frag) => `${LINKS.site}#${frag}`;

// First link of a job's `org` is the employer; a second one is the product.
const employer = (org) => {
  const [, url, name] = org.match(/<a href="([^"]+)">([^<]+)<\/a>/);
  return { '@type': 'Organization', name, url };
};
const schools = [...new Set(EDUCATION.map(([, , where]) => where))].map((name) => ({
  '@type': 'EducationalOrganization',
  name,
}));

export function profileLd(title) {
  const [city, country] = LINKS.location.split(', ');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': id('website'), url: LINKS.site, name: NAME, inLanguage: 'en' },
      {
        '@type': 'ProfilePage',
        '@id': id('profile'),
        url: LINKS.site,
        name: title,
        inLanguage: 'en',
        isPartOf: { '@id': id('website') },
        mainEntity: { '@id': id('person') },
      },
      {
        '@type': 'Person',
        '@id': id('person'),
        name: NAME,
        alternateName: 'Zvonimir Planinic',
        url: LINKS.site,
        image: `${LINKS.site}images/profile.jpg`,
        jobTitle: HEADLINE,
        description: PITCH,
        email: LINKS.email,
        address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: country },
        sameAs: [LINKS.linkedin, LINKS.github],
        knowsAbout: SKILLS.flatMap((s) => s.items),
        knowsLanguage: LANGUAGES.map(([lang]) => lang),
        // Past employers and schools; no `worksFor`, which would claim a current job.
        alumniOf: [...JOBS.map((j) => employer(j.org)), ...schools],
      },
    ],
  };
}
