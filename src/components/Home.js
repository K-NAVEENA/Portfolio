import photo from "../assets/photo.jpg";

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <img src={photo} alt="profile" className="profile" />
        <h1>Naveena K</h1>
        <h3>Frontend Developer | React</h3>
        <p>
          I build clean, responsive, and user-friendly web applications.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn primary">View Projects</a>
          <a href="/resume.pdf" download className="btn outline">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;

