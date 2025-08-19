import Header_component from '../components/reusable_components/header_component.js';

function About_component() {
  return (
    <div className="about-container">
        <Header_component />
      <div className="about-content">
        <h1>About Me</h1>
        <p>
          Hey there! 👋 I'm Ali, a passionate <strong>15-year-old full-stack web developer</strong> with a keen interest in building dynamic and user-friendly web applications. My journey into the world of development started at a young age, and I've since mastered a variety of tools and technologies that empower me to create seamless, responsive websites.
        </p>
        <p>
          I specialize in both <strong>frontend</strong> and <strong>backend</strong> development, using <strong>React</strong> to build modern, interactive UIs, and <strong>Node.js</strong> & <strong>Express</strong> to create powerful backend systems. Whether it's building real-time apps with <strong>WebSockets</strong>, working with databases like <strong>MongoDB</strong>, or crafting responsive layouts using <strong>HTML5</strong> and <strong>CSS3</strong>, I strive to deliver clean, efficient, and scalable code.
        </p>
        <p>
          Every day, I'm excited to learn and grow as a developer, and I'm always looking for new challenges to solve. My goal is to create applications that not only work well but also provide exceptional experiences for users.
        </p>
        <p>
          Feel free to browse through my work, and let’s connect if you'd like to collaborate or chat about tech! 💻🚀
        </p>
      </div>
    </div>
  );
}

export default About_component;
