import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, ChevronRightIcon, ClockIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { PortfolioButton } from '../components/team/PortfolioButton';
import { FinalCta } from '../components/sections/FinalCta';
import { team } from '../data/team';
import { usePageMeta } from '../hooks/usePageMeta';

export function TeamMemberProfile() {
  const { slug } = useParams();
  const index = team.findIndex((member) => member.slug === slug);
  const member = team[index];

  usePageMeta(
    member ? `${member.name} — ${member.roleShort}` : 'Team member',
    member?.intro ?? 'Meet the INK IT Solution team.'
  );

  if (!member) return <Navigate to="/team" replace />;

  const previous = team[(index - 1 + team.length) % team.length];
  const next = team[(index + 1) % team.length];
  const firstName = member.name.split(' ')[0];

  return (
    <>
      <section className="pb-20 pt-24 md:pb-28 md:pt-40" aria-labelledby="member-name">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-mist">
              <li>
                <Link to="/" className="transition-colors duration-200 ease-out hover:text-cloud">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <Link to="/team" className="transition-colors duration-200 ease-out hover:text-cloud">
                  Our Team
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span aria-current="page" className="text-cloud">
                  {member.name}
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[24px] border border-ink-line bg-ink-2 lg:sticky lg:top-28">
                <img
                  src={member.photo}
                  alt={`Portrait of ${member.name}, ${member.role} at INK IT Solution`}
                  style={{ objectPosition: member.photoPosition }}
                  className="aspect-[4/5] w-full object-cover" />
                
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-4">
              <p className="text-[12px] font-semibold uppercase tracking-eyebrow text-cyan">{member.role}</p>
              <h1
                id="member-name"
                className="mt-4 font-display text-[clamp(2.1rem,4.6vw_+_1rem,4.4rem)] font-semibold leading-[1.02] tracking-tightest text-cloud">
                
                {member.name}
              </h1>
              {member.designation && <p className="mt-4 text-xl text-mist">{member.designation}</p>}

              <div className="mt-8 flex max-w-lg flex-wrap gap-3">
                <PortfolioButton member={member} size="lg" className="flex-1 basis-[10rem]" />
                <Button to="/contact" size="lg" variant="secondary" className="flex-1 basis-[10rem] whitespace-nowrap">
                  Work with {firstName}
                </Button>
              </div>

              <dl className="mt-14 border-t border-ink-line">
                <div className="grid gap-3 border-b border-ink-line py-7 md:grid-cols-[180px_1fr]">
                  <dt className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">About</dt>
                  <dd className="text-lg leading-relaxed text-cloud/90">{member.intro}</dd>
                </div>
                <div className="grid gap-3 border-b border-ink-line py-7 md:grid-cols-[180px_1fr]">
                  <dt className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Expertise</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {member.expertise.map((skill) =>
                      <li key={skill} className="rounded-full border border-electric/40 bg-electric/10 px-3.5 py-1.5 text-[14px] text-cloud">
                          {skill}
                        </li>
                      )}
                    </ul>
                  </dd>
                </div>
                <div className="grid gap-3 border-b border-ink-line py-7 md:grid-cols-[180px_1fr]">
                  <dt className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Portfolio</dt>
                  <dd>
                    {member.portfolio.length > 0 ?
                    <ul className="flex flex-wrap gap-2.5">
                        {member.portfolio.map((link) =>
                      <li key={link.url}>
                            <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${member.name} on ${link.platform} (opens in a new tab)`}
                          className="group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-ink-line px-5 py-2.5 text-[14.5px] font-medium text-cloud transition-[border-color,color] duration-200 ease-out hover:border-electric/60 hover:text-cyan">
                          
                              {link.platform}
                              <ArrowUpRightIcon className="h-4 w-4 text-cyan transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                            </a>
                          </li>
                      )}
                      </ul> :

                    <p className="flex items-start gap-3 text-mist">
                        <ClockIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                        {firstName}'s portfolio is being prepared and will be linked here soon.
                      </p>
                    }
                  </dd>
                </div>
                <div className="grid gap-3 border-b border-ink-line py-7 md:grid-cols-[180px_1fr]">
                  <dt className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Connect</dt>
                  <dd>
                    {member.socials.length > 0 ?
                    <ul className="flex flex-wrap gap-2">
                        {member.socials.map((link) =>
                      <li key={link.url}>
                            <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] items-center rounded-full border border-ink-line px-4 py-2 text-[14px] text-cloud transition-colors duration-200 ease-out hover:border-electric/60 hover:text-cyan">
                          
                              {link.platform}
                            </a>
                          </li>
                      )}
                      </ul> :

                    <p className="text-mist">Social profiles will be added soon.</p>
                    }
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <nav aria-label="More team members" className="border-y border-ink-line">
        <Container className="grid grid-cols-2 gap-3 sm:gap-4">
          <Link to={`/team/${previous.slug}`} className="group flex items-center gap-4 py-8 pr-4">
            <ArrowLeftIcon className="h-5 w-5 shrink-0 text-cyan transition-transform duration-200 ease-out group-hover:-translate-x-1" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-[12px] uppercase tracking-eyebrow text-mist">Previous</span>
              <span className="mt-1 block truncate font-display text-lg text-cloud">{previous.name}</span>
            </span>
          </Link>
          <Link to={`/team/${next.slug}`} className="group flex items-center justify-end gap-4 border-l border-ink-line py-8 pl-4 text-right">
            <span className="min-w-0">
              <span className="block text-[12px] uppercase tracking-eyebrow text-mist">Next</span>
              <span className="mt-1 block truncate font-display text-lg text-cloud">{next.name}</span>
            </span>
            <ArrowRightIcon className="h-5 w-5 shrink-0 text-cyan transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Container>
      </nav>

      <FinalCta />
    </>);

}