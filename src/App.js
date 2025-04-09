import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes, Link } from 'react-router-dom';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';
import ProjectDetails from './ProjectDetails';
import GamesDetails from './GamesDetails';
import Education from './Education';

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img src="imgs/profile-logo.png" alt="Logo" style={{ width: '30px', height: '30px', marginRight: '10px' }} />
            Ao Gao
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/education">Education</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/experience">Experience</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/projects">Projects</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={
            <section id="about-me" className="mb-5">
              <h2>About Me</h2>
              <img src="imgs/image.png" alt="Profile" className="img-fluid rounded-circle mb-3" style={{ width: '150px', height: '150px' }} />
              <p className="lead">Hi, my name is Ao Gao<br />
              A Computer Graphics/XR Developer.</p>
              <p>I'm a developer from China, currently residing in Germany. Over the years, I have honed my skills in various programming languages, game engines, and design tools to bring ideas to life.</p>
              <p>I enjoy exploring the latest trends and innovations in the Computer Graphics and XR industry. I love to stay up to date with the latest advancements in computer graphics, and how they can be applied in various domains.</p>
            </section>
          } />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/project-details" element={<ProjectDetails />} />
          <Route path="/games-details" element={<GamesDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
