import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const Installation = () => {
    return (
        <div id = "installation" className="content-box">
            <h1 className="orange-accent-underline">Installation Guide</h1>
            <p>Install via NPM:</p>

            <div style={{padding: '10px', borderRadius:10, backgroundColor:'#1e1e1e', color:'white', width:'100%'}}>
                <code>npm install neurex</code>
            </div>

            <p>You may also install via Github directly</p>
            <div style={{padding: '10px', borderRadius:10, backgroundColor:'#1e1e1e', color:'white', width:'100%', overflow:'auto'}}>
                <div style={{width:"500px"}}>
                <code>npm install git+https://github.com/KarkAngelo114/Neurex.git</code>
            </div>
            </div>

            <div className="installation-note">
                <span style={{color:"blue"}}><FontAwesomeIcon icon={faExclamationCircle}/> NOTE</span>
                <p>Installation directly from Github might be possible, it is highly discourage to use it on production as it may contain breaking changes, bugs, or incomplete features.  </p>
                <p>It is used only for local development on trying out features that are currently in development.</p>
            </div>

            <p>Neurex may contain native bindings but you don't have to worry about it as the binaries are already shipped with the library itself and during runtime, it will use the corresponding compiled binaries. Therefore, no compilation-steps need after installation.</p>
        </div>
    );
}