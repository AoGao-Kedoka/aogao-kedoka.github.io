import React from 'react';

function Contact() {
  return (
    <section id="contact" className="container mt-5">
      <h2 className="text-center mb-4">Contact</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <p className="card-text">If you'd like to get in touch, feel free to reach out via email or connect with me on LinkedIn.</p>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <strong>Email:</strong> <a href="mailto:aogao@gmx.com">aogao@gmx.com</a>
                </li>
                <li>
                  <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">www.linkedin.com/in/aogao-kedoka</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;