import Section from '../components/Section';
import Timeline from '../components/Timeline';
import experience from '../data/experience';

function Experience() {
  const items = experience.map((job) => ({
    key: `${job.company}-${job.role}`,
    title: job.company,
    subtitle: job.role,
    period: job.period,
    description: job.description,
    highlight: job.current,
  }));

  return (
    <Section id="experience" title="Experience">
      <Timeline items={items} />
    </Section>
  );
}

export default Experience;
