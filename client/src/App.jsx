import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const TITLES = {
    '/': 'Jagruthi & Associates | Chartered Accountants, Sircilla & Hyderabad',
    '/services': 'Services | Jagruthi & Associates',
    '/about': 'About Us | Jagruthi & Associates',
    '/contact': 'Contact Us | Jagruthi & Associates',
};

// Scroll to the top and set the browser tab title on every page change.
const PageEffects = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = TITLES[pathname] || 'Page not found | Jagruthi & Associates';
    }, [pathname]);
    return null;
};

function App() {
    return (
        <Router>
            <PageEffects />
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
            <WhatsAppButton />
        </Router>
    );
}

export default App;
