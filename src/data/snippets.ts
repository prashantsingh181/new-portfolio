/** Code samples shown in case studies. */

export const jobPostingExample = `{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Senior Frontend Engineer",
  "description": "<p>Build and ship the candidate experience…</p>",
  "identifier": {
    "@type": "PropertyValue",
    "name": "Acme Technologies",
    "value": "ACME-10423"
  },
  "datePosted": "2026-11-18",
  "validThrough": "2026-12-31T23:59",
  "employmentType": "FULL_TIME",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "Acme Technologies",
    "sameAs": "https://acme.example",
    "logo": "https://acme.example/logo.png"
  },
  "jobLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Gurugram",
      "addressRegion": "Haryana",
      "addressCountry": "IN"
    }
  },
  "baseSalary": {
    "@type": "MonetaryAmount",
    "currency": "INR",
    "value": {
      "@type": "QuantitativeValue",
      "minValue": 2400000,
      "maxValue": 3600000,
      "unitText": "YEAR"
    }
  }
}`;

export const builderExample = `type Job = {
  id: string;
  title: string;
  descriptionHtml: string;
  postedAt: string;          // ISO date
  expiresAt?: string;        // only when the job really expires
  employmentType?: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "INTERN";
  company: { name: string; website?: string; logoUrl?: string };
  location: { city: string; state: string; country: string };
  salary?: { min: number; max: number; currency: string };
};

export function jobPostingJsonLd(job: Job) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.descriptionHtml,
    identifier: { "@type": "PropertyValue", name: job.company.name, value: job.id },
    datePosted: job.postedAt,
    // Omit rather than guess: no expiry date → no validThrough.
    ...(job.expiresAt && { validThrough: job.expiresAt }),
    ...(job.employmentType && { employmentType: job.employmentType }),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company.name,
      ...(job.company.website && { sameAs: job.company.website }),
      ...(job.company.logoUrl && { logo: job.company.logoUrl }),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location.city,
        addressRegion: job.location.state,
        addressCountry: job.location.country,
      },
    },
    // Only real salary data, and only if the page shows the same numbers.
    ...(job.salary && {
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: job.salary.currency,
        value: {
          "@type": "QuantitativeValue",
          minValue: job.salary.min,
          maxValue: job.salary.max,
          unitText: "YEAR",
        },
      },
    }),
  };
}

// In the job page (a server component):
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    // escape "<" so a job description can't close the script tag
    __html: JSON.stringify(jobPostingJsonLd(job)).replace(/</g, "\\\\u003c"),
  }}
/>`;
