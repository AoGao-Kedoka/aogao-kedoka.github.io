import profile from '../data/profile';
import Tag from '../components/Tag';
import './Hero.css';

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <img className="hero__avatar" src={profile.avatar} alt={profile.name} />
        <div className="hero__text">
          <p className="hero__eyebrow">Hi, my name is</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__tagline">{profile.tagline}</p>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="hero__about">
              {paragraph}
            </p>
          ))}
          <div className="hero__stack" aria-label="Tech stack">
            {profile.techStack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
