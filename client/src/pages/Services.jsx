import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SERVICES } from '../siteInfo';

const Services = () => (
    <div className="page">
        <div className="container">
            <div className="section-header">
                <h1 className="page-title">Our <span className="accent">Services</span></h1>
                <p>Audit, tax, registration and compliance services for individuals and businesses.</p>
            </div>

            <div className="card-grid card-grid-wide">
                {SERVICES.map(({ icon: Icon, name, desc }, i) => (
                    <motion.div
                        key={name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(i * 0.04, 0.4) }}
                        className="card glass"
                    >
                        <div className="card-icon"><Icon size={36} /></div>
                        <h3>{name}</h3>
                        <p className="muted">{desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="center" style={{ marginTop: '4rem' }}>
                <p className="muted" style={{ marginBottom: '1.5rem' }}>Not sure which service you need?</p>
                <Link to="/contact" className="btn btn-primary btn-lg">Ask Us</Link>
            </div>
        </div>
    </div>
);

export default Services;
