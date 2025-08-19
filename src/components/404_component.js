import { NavLink } from "react-router-dom";

function NotFound_component() {
  return (
    <div style={styles.errorContainer}>
      <div style={styles.errorBox}>
        <h1 style={styles.errorTitle}>404 - Page Not Found</h1>
        <p style={styles.errorMessage}>Oops! The page you're looking for doesn't exist.</p>
        <p style={styles.errorMessage}>Maybe you'd like to go back to the homepage?</p>
        <NavLink to="/" style={styles.backHomeButton}>Back to Home</NavLink>
      </div>
    </div>
  );
}

// Inline styles
const styles = {
  errorContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f9f9f9',
  },
  errorBox: {
    textAlign: 'center',
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '600px',
  },
  errorTitle: {
    fontSize: '2.5rem',
    color: '#e74c3c',
    marginBottom: '20px',
  },
  errorMessage: {
    fontSize: '1.2rem',
    color: '#555',
    marginBottom: '20px',
  },
  backHomeButton: {
    display: 'inline-block',
    fontSize: '1.1rem',
    padding: '10px 20px',
    backgroundColor: '#3498db',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    transition: 'background-color 0.3s ease',
  },
};

export default NotFound_component;
