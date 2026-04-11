import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphic Designing</h4>
                <h5>Freelance</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Started my journey in graphic designing, creating custom designs for various clients and building a strong portfolio in visual communication and brand identity.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Video Editing & Thumbnail Design</h4>
                <h5>Freelance</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Expanded my skills into video editing and thumbnail design, working with content creators to produce engaging videos and eye-catching thumbnails for YouTube and social media platforms.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Designer & Developer</h4>
                <h5>Freelance</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Actively working with small YouTubers and content creators, providing comprehensive design and development solutions including website design, graphic design, and video editing services.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
