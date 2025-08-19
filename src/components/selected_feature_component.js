import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header_component from './reusable_components/header_component.js';
import { useNavigate } from 'react-router-dom';

function Selected_feature_component() {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [feature, setFeature] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function getFeature() {
      try {
        const res = await fetch(`http://localhost:5000/${id}`);

        if (!res.ok) {
          setIsLoading(false);
          throw new Error('Feature not found');
        }

        const data = await res.json();
        setFeature(data);
        setIsLoading(false);
      } catch (e) {
        console.error(e);
        setError(e.message);
        setIsLoading(false);
      }
    }

    getFeature();
  }, [id]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="features-container">
      <Header_component />
      <div className="features-content">
        <h1>{feature.title}</h1>
        <div className="features-list">
          <div key={feature.id} className="feature-card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Selected_feature_component;
