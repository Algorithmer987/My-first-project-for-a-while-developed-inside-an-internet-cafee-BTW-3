import Header_component from "./reusable_components/header_component";

function Services_component() {
  return (
    <div className="services-container">
     <Header_component />
      <div className="services-content">
        <h1>Our Services</h1>
        <p>
          We offer a wide range of services to help you build your web applications from start to finish.
        </p>
        <ul>
          <li><strong>Web Development</strong>: Full-stack web development using modern technologies like React, Node.js, Express, and MongoDB.</li>
          <li><strong>UI/UX Design</strong>: Building responsive and intuitive user interfaces that provide an excellent user experience.</li>
          <li><strong>Database Management</strong>: Designing and managing scalable databases using MongoDB, SQL, and other technologies.</li>
          <li><strong>Real-time Applications</strong>: Developing real-time communication features using WebSockets and Socket.io.</li>
        </ul>
      </div>
    </div>
  );
}

export default Services_component;
