import { useLoaderData } from 'react-router-dom';
import Header_component from './reusable_components/header_component.js';

function Features_component() {
  const features = useLoaderData();
  console.log(features);
  return (
    <div className="features-container">
    <Header_component />
      <div className="features-content">
        <h1>Our Features</h1>
        <div className="features-list">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Features_component;
