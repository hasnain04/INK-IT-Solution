import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRightIcon, CheckIcon, GraduationCapIcon, UsersIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PackageCards } from '../components/training/PackageCards';
import { PlacementPanel } from '../components/training/PlacementPanel';
import { courses } from '../data/training';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';
import { NotFound } from './NotFound';

export function CourseDetail() {
  const { slug } = useParams();
  const course = courses.find((item) => item.slug === slug);
  usePageMeta(course ? `${course.title} — IT Training` : 'Course not found', course?.tagline ?? 'IT Training at INK IT Solution.');

  if (!course) return <NotFound />;
  const others = courses.filter((item) => item.slug !== course.slug);

  return (
    <>
      <PageHero
        eyebrow="IT Training · Course"
        title={course.title}
        description={course.tagline}
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'IT Training', to: '/training' },
        { label: course.title, to: `/training/${course.slug}` }]
        }
        actions={
        <>
            <Button to={`/training/enroll?course=${course.slug}`} size="lg" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
              Enroll in this Course
            </Button>
            <Button to={`/training/${course.slug}#packages`} variant="secondary" size="lg">
              See Packages
            </Button>
          </>
        } />
      

      {/* Overview */}
      <section className="pb-20 md:pb-24" aria-label="Course overview">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-cloud md:text-3xl">About this course</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-cloud/90">{course.overview}</p>

            <h3 className="mt-10 font-display text-xl font-semibold text-cloud">What you'll be able to do</h3>
            <ul className="mt-4 space-y-3">
              {course.outcomes.map((item) =>
              <li key={item} className="flex gap-3 leading-relaxed text-cloud/90">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                  {item}
                </li>
              )}
            </ul>
          </div>
          <aside className="space-y-8 lg:col-span-5">
            <div className="rounded-2xl border border-ink-line bg-ink-2 p-6">
              <p className="flex items-center gap-2.5 text-[13px] text-mist">
                <GraduationCapIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
                Level
              </p>
              <p className="mt-1 font-medium text-cloud">{course.level}</p>
              <p className="mt-5 flex items-center gap-2.5 text-[13px] text-mist">
                <UsersIcon className="h-4 w-4 text-cyan" aria-hidden="true" />
                Who it's for
              </p>
              <ul className="mt-1 space-y-1 text-cloud">
                {course.audience.map((item) =>
                <li key={item}>{item}</li>
                )}
              </ul>
            </div>
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Practical skills</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {course.skills.map((skill) =>
                <li key={skill} className="rounded-full bg-electric/10 px-3 py-1.5 text-[13.5px] text-cloud">
                    {skill}
                  </li>
                )}
              </ul>
            </div>
            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Tools you'll use</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {course.tools.map((tool) =>
                <li key={tool} className="rounded-full border border-ink-line px-3 py-1.5 text-[13.5px] text-cloud/90">
                    {tool}
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      {/* Curriculum */}
      <section className="bg-ink-2 py-20 md:py-28" aria-labelledby="curriculum-title">
        <Container>
          <SectionHeading
            eyebrow="Curriculum"
            title={<span id="curriculum-title">Topics Covered.</span>}
            description="The Foundation package covers the core modules. The Professional package adds the advanced modules marked below." />
          
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {course.modules.map((module, index) =>
            <li
              key={module.title}
              className={cn(
                'flex flex-col rounded-2xl border p-6',
                module.advanced ? 'border-dashed border-electric/40 bg-ink' : 'border-ink-line bg-ink-card'
              )}>
              
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-sm tabular-nums text-cyan">Module {String(index + 1).padStart(2, '0')}</span>
                  <span
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[11.5px] font-medium',
                    module.advanced ? 'bg-electric/15 text-cyan' : 'border border-ink-line text-mist'
                  )}>
                  
                    {module.advanced ? '6-month only' : '3 & 6 month'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-cloud">{module.title}</h3>
                <ul className="mt-4 space-y-2">
                  {module.topics.map((topic) =>
                <li key={topic} className="flex gap-2.5 text-[15px] leading-relaxed text-mist">
                      <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-cyan" />
                      {topic}
                    </li>
                )}
                </ul>
              </li>
            )}
          </ol>
        </Container>
      </section>

      {/* What to expect */}
      <section className="py-20 md:py-24" aria-labelledby="expect-title">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="What to expect" title={<span id="expect-title">How You'll Learn.</span>} />
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {course.expectations.map((item) =>
            <li key={item} className="flex gap-3 border-t border-ink-line py-5 text-[16.5px] text-cloud/90">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {item}
              </li>
            )}
          </ul>
        </Container>
      </section>

      {/* Packages */}
      <section id="packages" className="scroll-mt-24 bg-ink-2 py-20 md:py-28" aria-labelledby="course-packages-title">
        <Container>
          <SectionHeading
            eyebrow="Packages & pricing"
            title={<span id="course-packages-title">Choose Your Package.</span>}
            description={`Both packages include live classes, assignments, a certificate, and career placement support on successful completion.`} />
          
          <div className="mt-12">
            <PackageCards courseSlug={course.slug} />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-label="Career placement support">
        <Container>
          <PlacementPanel />
          <div className="mt-14">
            <h2 className="text-[12px] font-semibold uppercase tracking-eyebrow text-mist">Other courses</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {others.map((item) =>
              <li key={item.slug}>
                  <Link
                  to={`/training/${item.slug}`}
                  className="flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-ink-line px-5 py-4 text-cloud transition-colors duration-200 ease-out hover:border-electric/50">
                  
                    <span className="font-medium">{item.title}</span>
                    <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </Container>
      </section>
    </>);

}