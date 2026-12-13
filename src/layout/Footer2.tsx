
'use client';

import { useQuery } from '@apollo/client/react';
import { FOOTER_QUERY } from '@/src/graphql/footer';
import { PageSkeleton } from '@/src/components/Skeletons';
import { appendBaseUrl, strapiRichTextToText } from '@/src/helpers/common';

function Footer() {
  const { data, loading, error } = useQuery(FOOTER_QUERY);

  if (loading) return <PageSkeleton />;
  if (error || !data?.footer) return null;

  const { logo, subFooter, companyInfo, footerBottom } = data.footer;

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-border bg-surface-muted/60 md:mt-20">

      <div className="container-wide">

        {/* Brand Header */}
        <div className="flex flex-col gap-6 border-b border-border py-9 sm:flex-row sm:items-center sm:justify-between">

          <a
            href="/"
            aria-label="The Telephony Co home"
            className="inline-flex w-fit items-center"
          >
            <img
              src={appendBaseUrl(logo.logo.url)}
              alt="The Telephony Co"
              style={{
                width: `${logo.width}px`,
                height: `${logo.height}px`,
              }}
              className="h-10 w-auto object-contain md:h-12"
              loading="eager"
              decoding="async"
            />
          </a>

          {/* Region Selector */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Region
            </span>

            <a
              href="/india"
              className="rounded-full border border-border px-5 py-2 text-sm text-ink-muted transition-all duration-200 hover:border-ink hover:text-ink-strong"
            >
              India
            </a>

            <a
              href="/"
              className="rounded-full border border-ink bg-ink px-5 py-2 text-sm font-medium text-paper transition-all duration-200 hover:opacity-80"
            >
              Global
            </a>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-6 lg:gap-8 lg:py-16">

          {subFooter.map((section, index) => (
            <div key={index}>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-ink-strong">
                {section.heading}
              </h3>

              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block text-sm leading-relaxed text-ink-muted transition-all duration-200 hover:translate-x-1 hover:text-ink-strong"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Contact Information */}
        <div className="grid gap-12 border-t border-border py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">

          {/* Company Address */}
          <div className="lg:col-span-4">

            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.15em] text-ink-strong">
              {companyInfo.main.heading}
            </h3>

            <div className="space-y-5">

              {companyInfo.main.companyAddresses.map((address, index) => (
                <div key={index} className="flex items-start gap-4">

                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-ink/5 text-ink-strong">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                    >
                      <path
                        d="M12 21s-7-5.2-7-11a7 7 0 1114 0c0 5.8-7 11-7 11z"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>

                  <p className="whitespace-pre-line text-sm leading-7 text-ink-muted">
                    {strapiRichTextToText(address.address)}
                  </p>

                </div>
              ))}

            </div>
          </div>

          {/* Phone Numbers */}
          <div className="lg:col-span-8">

            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.15em] text-ink-strong">
              Call Us
            </h3>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">

              {companyInfo.countriesSection.countries.map((country, index) => (
                <a
                  key={index}
                  href={`tel:${country.number}`}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-all duration-300 hover:border-ink/30 hover:bg-surface-muted"
                >

                  <img
                    src={appendBaseUrl(country.flag.url)}
                    alt={`${country.name} flag`}
                    className="h-6 w-9 flex-none rounded-sm object-cover"
                  />

                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink-strong">
                      {country.number}
                    </span>

                    <span className="mt-1 block text-xs text-ink-muted">
                      {country.name}
                    </span>
                  </span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="ml-auto h-4 w-4 flex-none text-ink-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-ink-strong"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>

                </a>
              ))}

            </div>
          </div>

        </div>

        {/* Copyright & Social Links */}
        <div className="flex flex-col gap-5 border-t border-border py-7 text-sm sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs leading-relaxed text-ink-muted">
            {footerBottom.Copyright}
          </p>

          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">

            {footerBottom.socialMedia.map((social, index) => (
              <li key={index}>
                <a
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-ink-muted transition-colors duration-200 hover:text-ink-strong"
                >
                  {social.name}
                </a>
              </li>
            ))}

          </ul>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
