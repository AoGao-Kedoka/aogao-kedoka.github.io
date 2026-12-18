import Section from '../components/Section';
import Timeline from '../components/Timeline';
import education from '../data/education';

function Education() {
  const items = education.map((entry) => ({
    key: entry.degree,
    title: entry.degree,
    subtitle: entry.school,
    period: entry.period,
    description: entry.description,
  }));

  return (
    <Section id="education" title="Education">
      <Timeline items={items} />
    </Section>
  );
}

export default Education;
