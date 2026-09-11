import { useNavigate } from "react-router-dom";
import { NavigateTo } from "../scripts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faChevronUp, faFrown } from "@fortawesome/free-solid-svg-icons";
import { faArrowAltCircleLeft } from "@fortawesome/free-regular-svg-icons";
import { useState } from "react";
import { SideDrawer } from "../custom-components/side-drawer";
import { Dropdown, DropdownOption } from "../custom-components/dropdown";
import { Footer } from "../custom-components/footer";

export const ModelsPage = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [isDropdownClicked, setIsDropDownClicked] = useState(false);
    return (
        <>
            <header>
                <div className="header-left-branding">
                    <span  className="toShow" onClick={() => setIsOpen(true)}><FontAwesomeIcon icon={faBars}/></span>
                    <img src = "nrx-logo.png" className="img-logo"/>
                    <p>Neurex</p>
                </div>
                
                <SideDrawer isOpen={isOpen} action={() => setIsOpen(false)}>
                    <div className="header-left-branding">
                        <span className="toShow" onClick={() => setIsOpen(false)}>
                            <FontAwesomeIcon icon={faArrowAltCircleLeft} />
                        </span>
                        <img src="nrx-logo.png" className="img-logo" alt="logo" />
                        <p>Neurex</p>
                    </div>
                    <p className="animated-orange-underline" onClick={() => navigate("/")}>Overview</p>
                    <p className="animated-orange-underline" onClick={() => navigate("/javascript-nodejs")}>Guide</p>
                    <p className="animated-orange-underline current-highlighted">Models</p>
                    <p className="animated-orange-underline" onClick={() => navigate('/demo')} >Demos</p>
                    <p className="animated-orange-underline" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex')}>Github</p>
                    <p className="animated-orange-underline" onClick={() => NavigateTo('https://www.npmjs.com/package/neurex')}>NPM</p>
                    <p className="animated-orange-underline" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex/blob/main/CHANGELOG.md')}>Changelog</p>
                </SideDrawer>

                <div className="nav toHide">
                    <p className="animated-orange-underline" onClick={() => navigate("/")}>Overview</p>
                    <p className="animated-orange-underline" onClick={() => navigate("/javascript-nodejs")}>Guide</p>
                    <p className="animated-orange-underline current-highlighted">Models</p>
                    <p className="animated-orange-underline" onClick={() => navigate('/demo')} >Demos</p>
                    <p className="animated-orange-underline" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex')}>Github</p>
                    <p className="animated-orange-underline" onClick={() => NavigateTo('https://www.npmjs.com/package/neurex')}>NPM</p>
                    <p className="animated-orange-underline" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex/blob/main/CHANGELOG.md')}>Changelog</p>
                    <Dropdown
                        bg="#00000000"
                        fg="black"
                        isClicked={isDropdownClicked}
                        action={() => setIsDropDownClicked(!isDropdownClicked)}
                        component_label={<p className="animated-orange-underline">More <FontAwesomeIcon icon={faChevronUp} style={{
                            transform: isDropdownClicked ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.3s ease'
                        }}/></p>}
                        dropdownWidth="250"
                        textAlign={'left'}
                    >
                        <DropdownOption onHoverBackgroundColor="#e2e1e1" onHoverFontColor="black" action={() => navigate("/convert-to-json")}>
                            <p style={{fontSize:"0.9rem", fontWeight:600}}>Convert .nrx models to JSON</p>
                            <p style={{fontSize:"0.8rem", color:'gray'}}>Convert your <code>nrx</code> models for browser inferencing</p>
                        </DropdownOption>
                        <DropdownOption onHoverBackgroundColor="#e2e1e1" onHoverFontColor="black" action={() => navigate("/blogs")}>
                            <p style={{fontSize:"0.9rem", fontWeight:600}}>Blogs</p>
                            <p style={{fontSize:"0.8rem", color:'gray'}}>Explore latest discussions</p>
                        </DropdownOption>
                    </Dropdown>                    
                </div>
            </header>

            <section className="section-1">
                <div className="centered-hero-page-title">
                    <div style={{width:'50%'}}>
                        <h1>Neurex models</h1>
                        <p>Explore all existing pre-trained models designed for common tasks applicable in various applications</p>
                    </div>
                </div>

                <div className="model-list-container">
                    {/* Delete this if there are already available models */}
                    <div className="note">
                        <FontAwesomeIcon icon={faFrown} size="2x"/>
                        <p>It looks like there are no available models yet.</p>
                    </div>
                </div>
            </section>

            <section className="banner solar-flare-gradient-bg">
                <h1>Get started with NeurexJS</h1>
                <button type = "button"className="explore-more-btn" onClick = {() => navigate('/javascript-nodejs')}>Explore Tutorials</button>
            </section>

            <Footer/>
        </>
    );
}