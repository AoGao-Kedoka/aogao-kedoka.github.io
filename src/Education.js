import React, { useState } from 'react';
import './Education.css';

function Education() {
    const [showCourses, setShowCourses] = useState(false);
    const [showPracticals, setShowPracticals] = useState(false);

    return (
        <section id="education" className="container mt-5">
            <h2 className="text-center mb-4">Education</h2>
            <div className="timeline">
                <div className="timeline-item mb-4">
                    <h5>Master's in Computer Science: Games Engineering</h5>
                    <p>2023-2025</p>
                    <p>Technical University of Munich</p>
                    <p>Specialized in Computer Graphics, 3D Computer Vision and Deep Learning</p>
                </div>
                <div className="timeline-item mb-4">
                    <h5>Bachelor's in Computer Science: Games Engineering </h5>
                    <p>2019-2023</p>
                    <p>Technical University of Munich</p>
                    <p>Specialized in XR & 3D interaction</p>
                </div>
                <div className="timeline-item mb-4">
                    <h5>Abitur</h5>
                    <p>2015-2019</p>
                    <p>Ecolea Gymnasium</p>
                </div>
            </div>
        </section>
    );
}

export default Education;