import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Aboutus.css';

// Assets
import logo from '../assets/logo.png';
import heroBg from '../assets/hero-bg.png';
import aboutFinal from '../assets/about-final.png';
import aboutImage2 from '../assets/about-image2.png';
import aboutImage3 from '../assets/about-image-03.png';
import aboutImage4 from '../assets/about-image4.png';
import aboutImage5 from '../assets/about-image5.png';
import purposeIcon from '../assets/purpose-icon.png';
import visionIcon from '../assets/vision-icon.png';
import fbIcon from '../assets/fb.png';
import instaIcon from '../assets/insta.png';
import ytIcon from '../assets/yt.png';
import linkedinIcon from '../assets/linkedin.png';

const Aboutus = () => {
    const [activeGlance, setActiveGlance] = useState(0);
    const [activeVision, setActiveVision] = useState(0);

    const glanceData = [
        {
            tab: 'Our Commitment',
            title: 'Fostering Lasting Connections',
            desc: 'We prioritize a long-term perspective, cultivating lasting relationships that drive mutual growth and foster sustainable outcomes.',
            image: aboutImage2
        },
        {
            tab: 'Our Context',
            title: 'Shaping Future-Focused Relationships',
            desc: 'We prioritize enduring partnerships that drive innovation, growth, and long-term success for all involved.',
            image: aboutImage3
        },
        {
            tab: 'Our Beliefs',
            title: 'Committed to the Impact We Have on Every Life',
            desc: 'Our guiding beliefs in integrity, excellence, and innovation drive our commitment to achieving impactful results and building lasting trust.',
            image: aboutImage4
        },
        {
            tab: 'Our Roadmap',
            title: 'Build and Share Knowledge Pathways',
            desc: 'Develop comprehensive knowledge pathways and facilitate their dissemination, ensuring seamless access to critical insights and expertise across your organization',
            image: aboutImage5
        }
    ];

    const visionData = [
        {
            label: 'Vision',
            title: 'Our Vision',
            desc: 'We will continue to Rise to be an agile, customer-centric, and purpose-led company, delivering best-in-class technology solutions to our stakeholders.',
            image: aboutImage3,
            color: 'from-blue-500 to-cyan-400'
        },
        {
            label: 'Purpose',
            title: 'Our Purpose',
            desc: 'We are dedicated to leading the digital transformation journey by delivering innovative solutions that empower businesses to thrive in a dynamic world. We aim to drive growth, efficiency, and sustainability through cutting-edge technology and strategic insights.',
            image: purposeIcon,
            color: 'from-purple-500 to-pink-500'
        },
        {
            label: 'Value',
            title: 'Our Values',
            desc: 'Wyreflow is built on innovation, integrity, and long-term partnerships. We’re committed to delivering sustainable, impactful solutions while fostering continuous learning and collaboration, ensuring our clients stay ahead in the ever-evolving digital world.',
            image: visionIcon,
            color: 'from-amber-400 to-orange-500'
        }
    ];

    const nextGlance = () => setActiveGlance((prev) => (prev + 1) % glanceData.length);
    const prevGlance = () => setActiveGlance((prev) => (prev - 1 + glanceData.length) % glanceData.length);

    return (
        <div className="about-wrapper">
            {/* Header */}
            <nav className="navbar">
                <div className="container nav-container">
                    <div className="logo">
                        <img src={logo} alt="Wyreflow" />
                    </div>
                    <ul className="nav-links">
                        <li><a href="/">Home</a></li>
                        <li className="dropdown">
                            <a href="#" className="dropdown-toggle">Services</a>
                            <div className="dropdown-menu">
                                <div className="dropdown-grid">
                                    <a href="#">Artificial Intelligence</a>
                                    <a href="#">Cloud</a>
                                    <a href="#">Consulting</a>
                                    <a href="#">Cybersecurity</a>
                                    <a href="#">Cognitive Business Operations</a>
                                    <a href="#">Data & Analytics</a>
                                    <a href="#">Enterprise Solutions</a>
                                    <a href="#">Network Solutions & Services</a>
                                </div>
                            </div>
                        </li>
                        <li><a href="#" className="active">About Us</a></li>
                        <li><a href="#">Career</a></li>
                        <li className="dropdown">
                            <a href="#" className="dropdown-toggle">Industries</a>
                            <div className="dropdown-menu industries-dropdown">
                                <div className="dropdown-grid">
                                    <a href="#">E-commerce</a>
                                    <a href="#">Transportation & Logistics</a>
                                    <a href="#">Research and Development</a>
                                    <a href="#">HealthCare</a>
                                    <a href="#">Consulting</a>
                                    <a href="#">Software and Platforms</a>
                                    <a href="#">Ed-tech/Education</a>
                                    <a href="#">Government & Public Services</a>
                                    <a href="#">Recruitment</a>
                                    <a href="#">Communications and Media</a>
                                    <a href="#">High Tech</a>
                                    <a href="#">Banking</a>
                                </div>
                            </div>
                        </li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <img
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80"
                    alt="Building Digital Pathways"
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <div className="container">
                        <div className="hero-grid">
                            <div className="hero-left">
                                <div className="hero-label">
                                    <span className="vertical-bar"></span>
                                    <span className="label-text">About</span>
                                </div>
                                <h1 className="hero-title">
                                    Building Digital Pathways for <span className="highlight-text">Success</span>
                                </h1>
                            </div>
                            <div className="hero-right">
                                <p className="hero-description">
                                    At Wyreflow, we create innovative digital solutions that drive
                                    growth and transform your business for long-term success.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* At a Glance Section */}
            <section className="glance-section">
                <div className="section-container">
                    <h2 className="section-title text-center">Wyreflow at a Glance</h2>
                    <div className="glance-tabs">
                        {glanceData.map((item, index) => (
                            <button
                                key={index}
                                className={`glance-tab ${activeGlance === index ? "active" : ""}`}
                                onClick={() => setActiveGlance(index)}
                            >
                                {item.tab}
                            </button>
                        ))}
                    </div>
                    <div className="glance-content">
                        <div className="glance-text">
                            <h3 className="glance-content-title">
                                {glanceData[activeGlance].title}
                            </h3>
                            <p className="glance-description">
                                {glanceData[activeGlance].desc}
                            </p>
                            <div className="glance-pagination">
                                <span className="current-page">
                                    {String(activeGlance + 1).padStart(2, "0")}
                                </span>
                                <span className="separator">/</span>
                                <span className="total-pages">
                                    {String(glanceData.length).padStart(2, "0")}
                                </span>
                                <div className="pagination-line">
                                    <div
                                        className="pagination-progress"
                                        style={{ width: `${((activeGlance + 1) / glanceData.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="glance-nav">
                                <button className="nav-btn prev" onClick={prevGlance}>
                                    <ChevronLeft size={20} />
                                </button>
                                <button className="nav-btn next" onClick={nextGlance}>
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                        <div className="glance-image">
                            <img src={glanceData[activeGlance].image} alt={glanceData[activeGlance].tab} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision/Purpose/Value Section - Modern Refresh */}
            <section className="py-24 bg-black overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        {/* Interactive Tabs */}
                        <div className="w-full lg:w-1/3 flex flex-col gap-6">
                            {visionData.map((item, index) => (
                                <div
                                    key={index}
                                    className={`group cursor-pointer p-8 rounded-3xl transition-all duration-500 border ${activeVision === index
                                        ? 'bg-white/10 border-white/20 shadow-2xl shadow-blue-500/10'
                                        : 'bg-transparent border-white/5 hover:border-white/10'
                                        }`}
                                    onClick={() => setActiveVision(index)}
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center p-2.5 shadow-lg`}>
                                            {/* <img src={item.label === 'Value' ? logo : (item.label === 'Purpose' ? purposeIcon : visionIcon)} alt="" className="w-full h-full object-contain brightness-0 invert" /> */}
                                        </div>
                                        <h4 className="text-xl font-bold text-white uppercase tracking-widest">{item.label}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Visual Display */}
                        <div className="w-full lg:w-2/3 relative">
                            <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
                            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

                            <div className="relative z-10 p-8 lg:p-12 rounded-[40px] bg-white/[0.02] border border-white/10 backdrop-blur-3xl overflow-hidden group">
                                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${visionData[activeVision].color} opacity-[0.05] rounded-full blur-3xl transition-all duration-700`}></div>

                                <div className="flex flex-col md:flex-row gap-10 items-center">
                                    <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden shadow-2xl">
                                        <img
                                            src={visionData[activeVision].image}
                                            alt={visionData[activeVision].label}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="w-full md:w-1/2">
                                        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/10 text-transparent bg-clip-text bg-gradient-to-r ${visionData[activeVision].color}`}>
                                            {visionData[activeVision].label}
                                        </span>

                                        <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                                            {visionData[activeVision].title}
                                        </h2>

                                        <p className="text-lg text-gray-400 leading-relaxed font-medium">
                                            {visionData[activeVision].desc}
                                        </p>

                                        <div className="mt-10 flex items-center justify-between">
                                            <div className="flex items-center gap-6">
                                                <div className="h-px w-20 bg-gradient-to-r from-white/20 to-transparent"></div>
                                                <span className="text-white/20 font-mono text-sm tracking-[0.5em]">0{activeVision + 1}</span>
                                            </div>
                                            <div className="flex gap-4">
                                                <button
                                                    className="p-2 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
                                                    onClick={() => setActiveVision((prev) => (prev - 1 + visionData.length) % visionData.length)}
                                                >
                                                    <ChevronLeft size={20} />
                                                </button>
                                                <button
                                                    className="p-2 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
                                                    onClick={() => setActiveVision((prev) => (prev + 1) % visionData.length)}
                                                >
                                                    <ChevronRight size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="faq-section">
                <div className="container">
                    <h2 className="section-title text-center">Frequently Asked <span className="gradient-text">Questions</span></h2>
                    <div className="faq-accordion">
                        {[
                            { q: "What does Wyreflow do?", a: "Wyreflow offers a range of services including application services, ITES, mobility, cloud, big data, machine learning, and AI." },
                            { q: "What is the future for Wyreflow?", a: "Wyreflow is constantly innovating and expanding its services to meet the needs of both US clients and government projects." },
                            { q: "How can Wyreflow help my business grow?", a: "By leveraging cutting-edge technology, Wyreflow can provide tailored solutions that help businesses scale and succeed in their respective industries." },
                            { q: "What industries does Wyreflow serve?", a: "Wyreflow serves various industries including healthcare, finance, manufacturing, and more." }
                        ].map((item, index) => (
                            <div key={index} className="faq-item">
                                <div className="faq-question">
                                    <span>{item.q}</span>
                                    <ChevronRight size={18} />
                                </div>
                                <div className="faq-answer">
                                    <p>{item.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-wrap">
                <div className="container">
                    <div className="cta-box">
                        <h2>Where Technology Meets <span className="gradient-text">Vision</span></h2>
                        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Combining technology and vision to drive innovation and growth.</p>
                        <a href="#" className="btn-join">JOIN US</a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    {/* Social Section */}
                    <div className="footer-social-section">
                        <div className="footer-social-header">
                            <h1>Social</h1>
                            <h2>Follow us for the latest update</h2>
                        </div>
                        <div className="social-cards">
                            <a href="https://www.facebook.com/wyreflowtechnologies/" className="social-card group">
                                <div className="card-bg-overlay"></div>
                                <img src={aboutImage2} alt="" className="card-bg" />
                                <div className="card-content">
                                    <img src={logo} alt="" className="mini-logo" />
                                    <span>Facebook</span>
                                </div>
                            </a>
                            <a href="https://www.instagram.com/wyreflow_technologies/" className="social-card group">
                                <div className="card-bg-overlay"></div>
                                <img src={aboutImage3} alt="" className="card-bg" />
                                <div className="card-content">
                                    <img src={logo} alt="" className="mini-logo" />
                                    <span>Instagram</span>
                                </div>
                            </a>
                            <a href="https://www.youtube.com/@WyreflowTechnologies" className="social-card group">
                                <div className="card-bg-overlay"></div>
                                <img src={aboutImage4} alt="" className="card-bg" />
                                <div className="card-content">
                                    <img src={logo} alt="" className="mini-logo" />
                                    <span>Youtube</span>
                                </div>
                            </a>
                            <a href="https://www.linkedin.com/company/wyreflow-technologies" className="social-card group">
                                <div className="card-bg-overlay"></div>
                                <img src={aboutImage5} alt="" className="card-bg" />
                                <div className="card-content">
                                    <img src={logo} alt="" className="mini-logo" />
                                    <span>LinkedIn</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="footer-divider"></div>

                    <div className="footer-main">
                        <div className="footer-col">
                            <h5>Industries</h5>
                            <ul>
                                <li><a href="#">Banking</a></li>
                                <li><a href="#">Consulting</a></li>
                                <li><a href="#">Communications and Media</a></li>
                                <li><a href="#">E-commerce</a></li>
                                <li><a href="#">Ed-Tech / Education</a></li>
                                <li><a href="#">Government & Public Services</a></li>
                                <li><a href="#">HealthCare</a></li>
                                <li><a href="#">High-Tech</a></li>
                                <li><a href="#">Recruitment</a></li>
                                <li><a href="#">Software and Platforms</a></li>
                                <li><a href="#">Transportation & Logistics</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h5>Services</h5>
                            <ul>
                                <li><a href="#">Artificial Intelligence</a></li>
                                <li><a href="#">Cloud</a></li>
                                <li><a href="#">Consulting</a></li>
                                <li><a href="#">Cybersecurity</a></li>
                                <li><a href="#">Cognitive Business Operations</a></li>
                                <li><a href="#">Data & Analytics</a></li>
                                <li><a href="#">Enterprises solution</a></li>
                                <li><a href="#">Network Solution and Services</a></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h5>More Information</h5>
                            <ul>
                                <li><a href="#">About us</a></li>
                                <li><a href="#">Career</a></li>
                                <li><a href="#">Contact us</a></li>
                                <li><a href="#">Privacy Notice</a></li>
                                <li><a href="#">Terms & Condition</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <div className="footer-last-content">
                            <img src={logo} alt="company-logo" className="h-4 mr-2" />
                            <p>© 2024 Wyreflow. All Rights Reserved</p>
                        </div>
                        <div className="social-icon-container">
                            <a href="#"><img src={fbIcon} alt="" /></a>
                            <a href="#"><img src={instaIcon} alt="" /></a>
                            <a href="#"><img src={ytIcon} alt="" /></a>
                            <a href="#"><img src={linkedinIcon} alt="" /></a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Aboutus;
