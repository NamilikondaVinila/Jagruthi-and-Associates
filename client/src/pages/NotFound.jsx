import { Link } from 'react-router-dom';

const NotFound = () => (
    <div className="page">
        <div className="container section-header">
            <h1 className="page-title">Page not <span className="accent">found</span></h1>
            <p>The page you are looking for does not exist.</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Go to Home</Link>
        </div>
    </div>
);

export default NotFound;
