import { useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userType, setUserType] = useState<'innovator' | 'investor'>('innovator');
  const [formTab, setFormTab] = useState<'register' | 'pitch'>('register');
  
  // Registration form states
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    sector: '',
    message: '',
    agree: false
  });

  // Pitch form states (For Option 3: Ideas Endpoint)
  const [pitchForm, setPitchForm] = useState({
    title: '',
    description: '',
    sector: '',
    targetFunding: '',
    innovatorName: '',
    innovatorEmail: '',
    pitchVideoUrl: '',
    agree: false
  });

  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const API_BASE = 'http://localhost:3000/api';

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setRegisterForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handlePitchChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setPitchForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerForm.agree) {
      setNotification({ type: 'error', message: 'You must agree to the Terms of Service and Privacy Policy.' });
      return;
    }

    setIsSubmitting(true);
    setNotification(null);

    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userType,
          name: registerForm.name,
          email: registerForm.email,
          phone: registerForm.phone,
          city: registerForm.city,
          sector: registerForm.sector,
          message: registerForm.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong during registration.');
      }

      setNotification({
        type: 'success',
        message: 'Thank you! Your registration has been received. Our team will contact you shortly.',
      });
      
      // Reset form
      setRegisterForm({
        name: '',
        email: '',
        phone: '',
        city: '',
        sector: '',
        message: '',
        agree: false
      });
    } catch (error: any) {
      setNotification({
        type: 'error',
        message: error.message || 'Failed to connect to the server. Please ensure the backend is running.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePitchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pitchForm.agree) {
      setNotification({ type: 'error', message: 'You must agree to the Terms of Service and Privacy Policy.' });
      return;
    }

    setIsSubmitting(true);
    setNotification(null);

    try {
      const response = await fetch(`${API_BASE}/ideas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: pitchForm.title,
          description: pitchForm.description,
          sector: pitchForm.sector,
          targetFunding: pitchForm.targetFunding ? parseFloat(pitchForm.targetFunding) : undefined,
          innovatorName: pitchForm.innovatorName,
          innovatorEmail: pitchForm.innovatorEmail,
          pitchVideoUrl: pitchForm.pitchVideoUrl || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong while submitting your pitch.');
      }

      setNotification({
        type: 'success',
        message: 'Congratulations! Your business pitch has been submitted and saved. We will review it shortly.',
      });

      // Reset form
      setPitchForm({
        title: '',
        description: '',
        sector: '',
        targetFunding: '',
        innovatorName: '',
        innovatorEmail: '',
        pitchVideoUrl: '',
        agree: false
      });
    } catch (error: any) {
      setNotification({
        type: 'error',
        message: error.message || 'Failed to submit pitch. Please check if the backend server is running.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Header & Navigation */}
      <header>
        <nav className="navbar" id="top">
          <a href="#top" className="logo">
            IdeaLink<span>Pakistan</span>
          </a>
          
          <button 
            className={`mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            id="nav-toggle-btn"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li><a href="#top" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</a></li>
            <li><a href="#contact" onClick={() => { setMobileMenuOpen(false); setFormTab('register'); }} className="btn-nav">Get Started</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1>Where Pakistani Innovation Meets Smart Capital</h1>
          <p>
            IdeaLink Pakistan is the premier ecosystem bridging the gap between visionary entrepreneurs and strategic investors. Turn groundbreaking ideas into thriving businesses.
          </p>
          <div className="hero-btns">
            <a 
              href="#contact" 
              onClick={() => { setFormTab('pitch'); setUserType('innovator'); }} 
              className="btn btn-primary"
              id="hero-pitch-btn"
            >
              Pitch Your Idea
            </a>
            <a 
              href="#contact" 
              onClick={() => { setFormTab('register'); setUserType('investor'); }} 
              className="btn btn-secondary"
              id="hero-invest-btn"
            >
              Find Investment Opportunities
            </a>
          </div>
        </div>
      </section>

      {/* Dual Pathways Section */}
      <section id="how-it-works" className="pathways">
        {/* Innovator Card */}
        <div className="card">
          <h2>For Innovators 💡</h2>
          <ul>
            <li><strong>Submit Your Pitch:</strong> Present your business model, market research, and financial projections safely.</li>
            <li><strong>Get Discovered:</strong> Get your idea in front of verified local and international angel investors and VCs.</li>
            <li><strong>Build & Scale:</strong> Secure funding, find mentors, and launch your business into the Pakistani market.</li>
          </ul>
        </div>

        {/* Investor Card */}
        <div className="card investor-card">
          <h2>For Investors 💼</h2>
          <ul>
            <li><strong>Discover Vetted Startups:</strong> Browse through curated, high-potential Pakistani startups across various industries.</li>
            <li><strong>Analyze & Evaluate:</strong> Review pitch decks, traction data, and financial forecasts on a secure dashboard.</li>
            <li><strong>Invest & Multiply:</strong> Partner with brilliant minds to drive economic growth and claim your equity.</li>
          </ul>
        </div>
      </section>

      {/* Trust/Security Bar */}
      <div className="security-bar">
        <p>🔒 <strong>Trust & Security First:</strong> Every profile is verified. We utilize strict NDA guidelines to keep your ideas and intellectual property 100% safe.</p>
      </div>

      {/* Contact & Registration Section */}
      <section id="contact" className="contact-section">
        <h2>Get In Touch With Us</h2>
        <p>Whether you want to partner, pitch your startup, or launch your investor profile, our team is here to help.</p>

        {/* Form Tab Toggles */}
        <div className="form-tabs">
          <button 
            type="button"
            className={`form-tab-btn ${formTab === 'register' ? 'active' : ''} ${userType === 'investor' && formTab === 'register' ? 'investor' : ''}`}
            onClick={() => { setFormTab('register'); setNotification(null); }}
            id="tab-register-btn"
          >
            Register / Inquire
          </button>
          <button 
            type="button"
            className={`form-tab-btn ${formTab === 'pitch' ? 'active' : ''}`}
            onClick={() => { setFormTab('pitch'); setUserType('innovator'); setNotification(null); }}
            id="tab-pitch-btn"
          >
            Pitch Business Idea
          </button>
        </div>

        {notification && (
          <div className={`form-notification ${notification.type}`} id="form-notification-alert">
            {notification.type === 'success' ? '✅' : '❌'} {notification.message}
          </div>
        )}

        {/* Dynamic Forms */}
        {formTab === 'register' ? (
          <form className={`contact-form ${userType === 'investor' ? 'investor-mode' : ''}`} onSubmit={handleRegisterSubmit} id="contact-register-form">
            <label>I am an:</label>
            <div className="radio-group">
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="user_type" 
                  value="innovator" 
                  checked={userType === 'innovator'}
                  onChange={() => setUserType('innovator')}
                  id="user-type-innovator-radio"
                /> Innovator / Entrepreneur
              </label>
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="user_type" 
                  value="investor" 
                  checked={userType === 'investor'}
                  onChange={() => setUserType('investor')}
                  id="user-type-investor-radio"
                /> Investor
              </label>
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                placeholder="e.g., Muhammad Ali"
                value={registerForm.name}
                onChange={handleRegisterChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  placeholder="name@example.com"
                  value={registerForm.email}
                  onChange={handleRegisterChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  required 
                  placeholder="+92 300 1234567"
                  value={registerForm.phone}
                  onChange={handleRegisterChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City / Location</label>
                <select 
                  id="city" 
                  name="city" 
                  required
                  value={registerForm.city}
                  onChange={handleRegisterChange}
                >
                  <option value="" disabled>Select your city</option>
                  <option value="karachi">Karachi</option>
                  <option value="lahore">Lahore</option>
                  <option value="islamabad">Islamabad</option>
                  <option value="rawalpindi">Rawalpindi</option>
                  <option value="faisalabad">Faisalabad</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="sector">Business Sector</label>
                <select 
                  id="sector" 
                  name="sector" 
                  required
                  value={registerForm.sector}
                  onChange={handleRegisterChange}
                >
                  <option value="" disabled>Select Industry</option>
                  <option value="fintech">FinTech</option>
                  <option value="agritech">AgriTech</option>
                  <option value="edtech">EdTech</option>
                  <option value="ecommerce">E-Commerce</option>
                  <option value="healthtech">HealthTech</option>
                  <option value="other">Other / Mixed</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">
                {userType === 'innovator' ? 'Your Message / Brief Idea Overview' : 'Investment Preferences / Questions'}
              </label>
              <textarea 
                id="message" 
                name="message" 
                rows={5} 
                required 
                placeholder={userType === 'innovator' ? 'Tell us briefly about your venture...' : 'Tell us about your portfolio size, sectors of interest, etc...'}
                value={registerForm.message}
                onChange={handleRegisterChange}
              ></textarea>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  name="agree"
                  required
                  checked={registerForm.agree}
                  onChange={handleRegisterChange}
                  id="register-agree-checkbox"
                /> I agree to the Terms of Service and Privacy Policy.
              </label>
            </div>

            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Registering...' : 'Send Message / Register'}
            </button>
          </form>
        ) : (
          /* Pitch Form Tab (Save startup pitch directly to backend database) */
          <form className="contact-form" onSubmit={handlePitchSubmit} id="contact-pitch-form">
            <div className="form-group">
              <label htmlFor="title">Idea / Startup Title</label>
              <input 
                type="text" 
                id="title" 
                name="title" 
                required 
                placeholder="e.g., Solar-Powered Crop Monitoring"
                value={pitchForm.title}
                onChange={handlePitchChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="innovatorName">Innovator Full Name</label>
                <input 
                  type="text" 
                  id="innovatorName" 
                  name="innovatorName" 
                  required 
                  placeholder="e.g., Muhammad Ali"
                  value={pitchForm.innovatorName}
                  onChange={handlePitchChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="innovatorEmail">Innovator Email Address</label>
                <input 
                  type="email" 
                  id="innovatorEmail" 
                  name="innovatorEmail" 
                  required 
                  placeholder="name@example.com"
                  value={pitchForm.innovatorEmail}
                  onChange={handlePitchChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="pitchSector">Business Sector</label>
                <select 
                  id="pitchSector" 
                  name="sector" 
                  required
                  value={pitchForm.sector}
                  onChange={handlePitchChange}
                >
                  <option value="" disabled>Select Industry</option>
                  <option value="fintech">FinTech</option>
                  <option value="agritech">AgriTech</option>
                  <option value="edtech">EdTech</option>
                  <option value="ecommerce">E-Commerce</option>
                  <option value="healthtech">HealthTech</option>
                  <option value="other">Other / Mixed</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="targetFunding">Target Funding ($ USD)</label>
                <input 
                  type="number" 
                  id="targetFunding" 
                  name="targetFunding" 
                  placeholder="e.g., 50000"
                  value={pitchForm.targetFunding}
                  onChange={handlePitchChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="pitchVideoUrl">Pitch Video / Slide Deck URL (Optional)</label>
              <input 
                type="text" 
                id="pitchVideoUrl" 
                name="pitchVideoUrl" 
                placeholder="e.g., https://youtube.com/watch?v=... or Google Drive URL"
                value={pitchForm.pitchVideoUrl}
                onChange={handlePitchChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Detailed Description & Value Proposition</label>
              <textarea 
                id="description" 
                name="description" 
                rows={6} 
                required 
                placeholder="Describe your business model, customer pain points, market size, and your solution..."
                value={pitchForm.description}
                onChange={handlePitchChange}
              ></textarea>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input 
                  type="checkbox" 
                  name="agree"
                  required
                  checked={pitchForm.agree}
                  onChange={handlePitchChange}
                  id="pitch-agree-checkbox"
                /> I agree to the Terms of Service and Privacy Policy.
              </label>
            </div>

            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting Pitch...' : 'Submit Pitch / Register'}
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-container">
          <div className="footer-col">
            <h3>IdeaLink Pakistan</h3>
            <p>Building the future of Pakistan's startup and business investment landscape.</p>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <a href="#top">Home</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#contact">Get Started</a>
          </div>
          <div className="footer-col">
            <h3>Contact Info</h3>
            <p>Email: info@idealinkpakistan.pk</p>
            <p>Phone: +92 21 111 IDEALINK</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 IdeaLink Pakistan. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
