import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectGrid } from '../work/ProjectGrid';

export function WorkSection() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="work-title">
      <Container>
        <SectionHeading
          eyebrow="Featured work"
          title={<span id="work-title">Ideas We've Turned Into Experiences.</span>}
          description="Explore selected creative projects, digital experiences, and solutions that demonstrate our approach to solving real-world challenges."
          aside={
          <Button
            to="/work"
            variant="secondary"
            className="self-start lg:self-end"
            trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
            
              View all work
            </Button>
          } />
        
        <div className="mt-12">
          <ProjectGrid limit={4} />
        </div>
        <p className="mt-12 text-[13.5px] text-mist">
          Projects marked “Concept project” are self-initiated studies that show our thinking. Client work
          is published with permission and labelled separately.
        </p>
      </Container>
    </section>);

}