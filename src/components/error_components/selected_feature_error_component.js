import { useRouteError, NavLink } from "react-router-dom";
import '../../style/index.css'

function Selected_feature_error_component() {
  const error = useRouteError(); 

  return (
    <div style={styles.errorContainer}>
      <div style={styles.errorBox}>
        <h1 style={styles.errorTitle}>Something Went Wrong!</h1>
        <p style={styles.errorMessage}>
          {error?.message || "An unexpected error occurred."}
        </p>
        <NavLink to="/" style={styles.backHomeButton}>Back to Home</NavLink>
      </div>
    </div>
  );
}

const styles = {
  errorContainer: {
    display: 'flex !important',
    justifyContent: 'center !important',
    alignItems: 'center !important',
    height: '100vh !important',
    backgroundColor: '#f9f9f9 !important'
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
    marginBottom: '30px',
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

export default Selected_feature_error_component;
