import Section from '../components/Section';
import profile from '../data/profile';
import './Contact.css';

function Contact() {
  const { email, linkedin, github } = profile.contact;
  const links = [
    { label: 'Email', href: `mailto:${email}`, text: email },
    { label: 'LinkedIn', href: linkedin, text: linkedin.replace(/^https?:\/\/(www\.)?/, '') },
    { label: 'GitHub', href: github, text: github.replace(/^https?:\/\//, '') },
  ];

  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="If you'd like to get in touch, feel free to reach out via email or connect with me on LinkedIn."
      muted
    >
      <ul className="contact">
        {links.map(({ label, href, text }) => (
          <li key={label} className="contact__item">
            <span className="contact__label">{label}</span>
            <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
              {text}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Contact;
