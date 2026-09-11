import { useNavigate } from 'react-router-dom';
import './index.css';
import { NavigateTo } from '../../scripts';

export const Footer = () => {
    const navigate = useNavigate();
    return (
        <>
            <section className='footer-section'>
                <div className='footer-sub-section-container'>
                    <div className="footer-details left-side-footer-details">
                        <img src='./nrx-logo.png' className="img-logo"/>
                        <p>Made with 💖</p>
                    </div>
                    <div className="footer-details">
                        <h2>Resources</h2>
                        <div style={{listStyle:"none", width:'fit-content'}}>
                            <li className = "footer-link" onClick={() => navigate("/javascript-nodejs")}>API</li>
                            <li className = "footer-link" onClick={() => navigate("/models")}>Models</li>
                            <li className = "footer-link" onClick={() => navigate("/demo")}>Demos</li>
                            <li className = "footer-link" onClick={() => navigate("/convert-to-json")}>Converter</li>
                            <li className = "footer-link" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex')}>Repository</li>
                            <li className = "footer-link"onClick={() => NavigateTo('https://www.npmjs.com/package/neurex')}>NPM</li>
                        </div>
                    </div>
                    <div className="footer-details">
                        <h2>Community</h2>
                        <div style={{listStyle:"none", width:'fit-content'}}>
                            <li className = "footer-link" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex/issues')}>Discussions</li>
                            <li className = "footer-link" onClick={() => navigate('/blogs')}>Blogs</li>
                        </div>
                    </div>
                    <div className="footer-details">
                        <h2>Support</h2>
                        <div style={{listStyle:"none", width:'fit-content'}}>
                            <li className = "footer-link" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex/issues')}>Open an Issue</li>
                        </div>
                    </div>
                </div>
                <hr/>
                <footer>
                    <p>Copyright &copy; {new Date().getFullYear()} Neurex. All rights reserved  </p>
                </footer>
            </section>
        </>
    );
}