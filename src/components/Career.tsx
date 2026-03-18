import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Achievements <span>&</span>
          <br /> Goals
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Team Leader</h4>
                <h5>Robustar</h5>
              </div>
              <h3>Team</h3>
            </div>
            <p>
              Leading a robotics team of 6-7 members (including 3 senior members). Focused on building innovative, scalable, and impactful real-world tech projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Innovator</h4>
                <h5>INSPIRE MANAK</h5>
              </div>
              <h3>Projects</h3>
            </div>
            <p>
              Actively working on INSPIRE MANAK level projects. Building multiple real-world problem-solving systems combining software, AI, and hardware.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Future Vision</h4>
                <h5>Startup & Engineering</h5>
              </div>
              <h3>Goal</h3>
            </div>
            <p>
              My goal is to crack JEE to pursue my engineering aspirations, while simultaneously building a strong tech startup to deliver meaningful technological solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
