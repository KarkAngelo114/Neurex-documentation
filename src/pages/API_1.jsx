import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faBars, faChevronCircleUp, faChevronUp, faExclamationCircle } from "@fortawesome/free-solid-svg-icons";
import { faArrowAltCircleLeft } from "@fortawesome/free-regular-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import { NavigateTo } from "../scripts";
import { useEffect, useState } from "react";
import { SideDrawer } from "../custom-components/side-drawer";
import { Dropdown, DropdownOption } from "../custom-components/dropdown";
import { Installation } from "./api-sections/installation";
import { API } from "./api-sections/api";
import { GettingStarted } from "./api-sections/getting_started";
import { LoadingDatasets } from "./api-sections/loading_datasets";
import { BuildingNeuralNetwork } from "./api-sections/building_neural_networks";
import { SaveAndLoad } from "./api-sections/saving-and-loading";
import { ModelEvalFunc } from "./api-sections/model_evals";
import { TemplatedModel } from "./api-sections/templates";
import { Optimizers } from "./api-sections/optimizers";
import { CustomOptimizers } from "./api-sections/custom_optimizers";
import { Schedulers } from "./api-sections/schedulers";
import { CustomSchedulers } from "./api-sections/custom_shedulers";
import { VisualizerPlugins } from "./api-sections/VisualizerPlugins";
import { Footer } from "../custom-components/footer";
import { LayersAPI } from "./api-sections/layers";
import { DataHandlingAPIS } from "./api-sections/data-handling-api";
import { MathOpsAPIs } from "./api-sections/math";
import { PreprocessorAPIs } from "./api-sections/preprocessors";
import { EvaluatorAPIs } from "./api-sections/evaluator-apis";
import { GradientNorms } from "./api-sections/gradient-normalizer";


export const Javascript_Node = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [isDropdownClicked, setIsDropDownClicked] = useState(false);

    useEffect(() => {
        window.hljs.highlightAll();

        // Run on initial load
        window.addEventListener('load', scrollToContent);

        // Run whenever the user changes the hash in the URL without reloading
        window.addEventListener('hashchange', scrollToContent);


    },[]);

    const scrollToContent = () => {
        const hash = window.location.hash;
        if (!hash) return;

        const targetId = decodeURIComponent(hash.substring(1));
            
        // Use requestAnimationFrame or a small timeout to wait for rendering
        setTimeout(() => {
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    const scrollTop = () => {
        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    }
    
    return (
        <>
            <header>
                <div className="header-left-branding">
                    <span  className="toShow" onClick={() => setIsOpen(true)}><FontAwesomeIcon icon={faBars}/></span>
                    <img src = "nrx-logo.png" className="img-logo"/>
                    <p>Neurex</p>
                </div>
            

                <SideDrawer isOpen={isOpen} action={() => setIsOpen(false)}>
                    <div className="nav-items">
                        <div className="header-left-branding">
                            <span className="toShow" onClick={() => setIsOpen(false)}>
                                <FontAwesomeIcon icon={faArrowAltCircleLeft} />
                            </span>
                            <img src="nrx-logo.png" className="img-logo" alt="logo" />
                            <p>Neurex</p>
                        </div>
                        <div style={{overflow:'auto'}}>
                            <p className="animated-orange-underline" onClick={() => navigate("/")}>Overview</p>
                            <p className="animated-orange-underline  current-highlighted">Guide</p>
                            <p className="animated-orange-underline" onClick={() => navigate("/models")}>Models</p>
                            <p className="animated-orange-underline" onClick={() => navigate('/demo')}>Demos</p>
                            <p className="animated-orange-underline" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex')}>Github</p>
                            <p className="animated-orange-underline" onClick={() => NavigateTo('https://www.npmjs.com/package/neurex')}>NPM</p>
                            <p className="animated-orange-underline" onClick={() => NavigateTo('https://github.com/KarkAngelo114/Neurex/blob/main/CHANGELOG.md')}>Changelog</p>
                            <hr style={{padding:1, background:'black'}}/>
                            <div>
                                <p><a href = "#installation" onClick={() => setIsOpen(false)}>Installation guide</a></p>
                                <p><a href = "#getting-started" onClick={() => setIsOpen(false)}>Getting Started</a></p>
                                <p><a href = "#APIs" onClick={() => setIsOpen(false)}>APIs</a></p>
                                <p><a href = "#classes-and-namespaces" onClick={() => setIsOpen(false)}>Classes and Namespaces</a></p>
                                <div>
                                    <p><b>Core</b></p>
                                    <div style={{marginLeft:'20px'}}>
                                        <p><a href="#neurex" onClick={() => setIsOpen(false)}><code>Neurex</code></a></p>
                                        <div style={{marginLeft:'20px'}}>
                                            <p><a href = "#load-saved-model" onClick={() => setIsOpen(false)}><code>nrx.loadSavedModel</code></a></p>
                                            <p><a href = "#save_model" onClick={() => setIsOpen(false)}><code>nrx.saveModel</code></a></p>
                                            <p><a href = "#configure" onClick={() => setIsOpen(false)}><code>nrx.configure</code></a></p>
                                            <p><a href = "#sequential-build" onClick={() => setIsOpen(false)}><code>nrx.sequentialBuild</code></a></p>
                                            <p><a href = "#model-summary" onClick={() => setIsOpen(false)}><code>nrx.modelSummary</code></a></p>
                                            <p><a href = "#get-tensor-shape" onClick={() => setIsOpen(false)}><code>nrx.getTensorShape</code></a></p>
                                            <p><a href = "#get-input-size" onClick={() => setIsOpen(false)}><code>nrx.getInputSize</code></a></p>
                                            <p><a href = "#get-model-config"><code>nrx.get_model_config</code></a></p>
                                            <p><a href = "#get-miscellaneous-data" onClick={() => setIsOpen(false)}><code>nrx.get_miscellaneous_data</code></a></p>
                                            <p><a href = "#train" onClick={() => setIsOpen(false)}><code>nrx.train</code></a></p>
                                            <p><a href = "#predict" onClick={() => setIsOpen(false)}><code>nrx.predict</code></a></p>
                                            <p><a href = "#pop" onClick={() => setIsOpen(false)}><code>nrx.pop</code></a></p>
                                            <p><a href = "#add-layer" onClick={() => setIsOpen(false)}><code>nrx.add_layer</code></a></p>
                                            <p><a href = "#set-params" onClick={() => setIsOpen(false)}><code>nrx.setParams</code></a></p>
                                            <p><a href = "#release-mem" onClick={() => setIsOpen(false)}><code>nrx.releaseMem</code></a></p>
                                            <p><a href = "#feedforward" onClick={() => setIsOpen(false)}><code>nrx.feedforward</code></a></p>
                                            <p><a href = "#get-output-layer-delta" onClick={() => setIsOpen(false)}><code>nrx.getOutputLayerDelta</code></a></p>
                                            <p><a href = "#backpropagation" onClick={() => setIsOpen(false)}><code>nrx.backpropagation</code></a></p>
                                            <p><a href = "#update-params" onClick={() => setIsOpen(false)}><code>nrx.updateParams</code></a></p>
                                            <p><a href = "#zero-grads" onClick={() => setIsOpen(false)}><code>nrx.zero_grads</code></a></p>
                                            <p><a href="#onnx-export" onClick={() => setIsOpen(false)}><code>nrx.export_to_ONNX</code></a></p>
                                        </div>
                                        <p><a href="#layers" onClick={() => setIsOpen(false)}><code>Layers</code></a></p>
                                        <div style={{marginLeft:'20px'}}>
                                            <p><a href = "#input-shape" onClick={() => setIsOpen(false)}><code>layer.inputShape</code></a></p>
                                            <p><a href = "#connected-layer" onClick={() => setIsOpen(false)}><code>layer.connectedLayer</code></a></p>
                                            <p><a href = "#convolutional-layer" onClick={() => setIsOpen(false)}><code>layer.convolutionalLayer</code></a></p>
                                            <p><a href = "#embedding-layer" onClick={() => setIsOpen(false)}><code>layer.embeddingLayer</code></a></p>
                                            <p><a href = "#max-pool" onClick={() => setIsOpen(false)}><code>layer.maxPooling</code></a></p>
                                            <p><a href = "#recurrent-cell" onClick={() => setIsOpen(false)}><code>layer.recurrentCell</code></a></p>
                                            <p><a href = "#transpose-conv" onClick={() => setIsOpen(false)}><code>layer.transConvLayer</code></a></p>
                                            <p><a href = "#reshape" onClick={() => setIsOpen(false)}><code>layer.reshape</code></a></p>
                                            <p><a href = "#simple-attention" onClick={() => setIsOpen(false)}><code>layer.simpleAttention</code></a></p>
                                            <p><a href = "#multi-head-attention" onClick={() => setIsOpen(false)}><code>layer.multiHeadAttention</code></a></p>
                                            <p><a href = "#layer-norm" onClick={() => setIsOpen(false)}><code>layer.layerNorm</code></a></p>
                                            <p><a href = "#residual-start" onClick={() => setIsOpen(false)}><code>layer.residualStart</code></a></p>
                                            <p><a href = "#residual-end" onClick={() => setIsOpen(false)}><code>layer.residualEnd</code></a></p>
                                        </div>
                                    </div>
                                    
                                    <p><b>Data Handling</b></p>
                                    <div style={{marginLeft:'20px'}}>
                                        <p><a href="#csvdatahandler" onClick={() => setIsOpen(false)}><code>CsvDataHandler</code></a></p>
                                        <p><a href="#minmaxscaler" onClick={() => setIsOpen(false)}><code>MinMaxScaler</code></a></p>                                
                                    </div>
                                    
                                    <p><b>Preprocessing</b></p>
                                    <div style={{marginLeft:'20px'}}>
                                        <p><a href="#load_images_from_directory" onClick={() => setIsOpen(false)}><code>load_images_from_directory</code></a></p>
                                        <p><a href="#load_single_image" onClick={() => setIsOpen(false)}><code>load_single_image</code></a></p>
                                        <p><a href="#load_multiple_images" onClick={() => setIsOpen(false)}><code>load_multiple_images</code></a></p>
                                        <p><a href="#split_dataset" onClick={() => setIsOpen(false)}><code>split_dataset</code></a></p>
                                        <p><a href="#onehotencoded" onClick={() => setIsOpen(false)}><code>OneHotEncoded</code></a></p>
                                        <p><a href="#integerlabeling" onClick={() => setIsOpen(false)}><code>IntegerLabeling</code></a></p>
                                        <p><a href="#binarylabeling" onClick={() => setIsOpen(false)}><code>BinaryLabeling</code></a></p>
                                        <p><a href="#buildVocab" onClick={() => setIsOpen(false)}><code>buildVocab</code></a></p>
                                        <p><a href="#buildWord2Id" onClick={() => setIsOpen(false)}><code>buildWord2Id</code></a></p>
                                        <p><a href="#Encode" onClick={() => setIsOpen(false)}><code>Encode</code></a></p>
                                    </div>

                                    <p><b>Math Ops</b></p>
                                    <div style={{marginLeft:'20px'}}>
                                        <p><a href="#element-wise-mul" onClick={() => setIsOpen(false)}><code>element_wise_mul</code></a></p>
                                        <p><a href="#element-wise-sub" onClick={() => setIsOpen(false)}><code>element_wise_sub</code></a></p>
                                        <p><a href="#scaleDiff" onClick={() => setIsOpen(false)}><code>scaleDiff</code></a></p>
                                        <p><a href="#relu" onClick={() => setIsOpen(false)}><code>relu</code></a></p>
                                        <p><a href="#sigmoid" onClick={() => setIsOpen(false)}><code>sigmoid</code></a></p>
                                        <p><a href="#tanh" onClick={() => setIsOpen(false)}><code>tanh</code></a></p>
                                        <p><a href="#softmax" onClick={() => setIsOpen(false)}><code>softmax</code></a></p>
                                        <p><a href="#linear" onClick={() => setIsOpen(false)}><code>linear</code></a></p>
                                    </div>

                                    <p><b>Optimizers</b></p>
                                    <div style={{marginLeft:'10px'}}>
                                        <p><a href="#Adam" onClick={() => setIsOpen(false)}><code>Adam</code></a></p>
                                        <p><a href="#SGD" onClick={() => setIsOpen(false)}><code>SGD</code></a></p>
                                        <p><a href="#RMSprop" onClick={() => setIsOpen(false)}><code>RMSprop</code></a></p>
                                    </div>

                                    <p><b>Schedulers</b></p>
                                    <div style={{marginLeft:'10px'}}>
                                        <p><a href="#step-decay" onClick={() => setIsOpen(false)}><code>stepDecay</code></a></p>
                                        <p><a href="#exponential-decay" onClick={() => setIsOpen(false)}><code>exponentialDecay</code></a></p>
                                        <p><a href="#cosine-annealing" onClick={() => setIsOpen(false)}><code>cosineAnnealing</code></a></p>
                                        <p><a href="#reduce-on-plateau" onClick={() => setIsOpen(false)}><code>reduceOnPlateau</code></a></p>
                                    </div>

                                    <p><b>Gradient Normalizers</b></p>
                                    <div style={{marginLeft:'10px'}}>
                                        <p><a href="#clip-gradient" onClick={() => setIsOpen(false)}><code>clipGradient</code></a></p>
                                    </div>
                                    
                                    <p><b>Evaluation metrics</b></p>
                                    <div style={{marginLeft:'20px'}}>
                                        <p><a href="#regressionmetrics" onClick={() => setIsOpen(false)}><code>RegressionMetrics</code></a></p>
                                        <p><a href="#classificationmetrics" onClick={() => setIsOpen(false)}><code>ClassificationMetrics</code></a></p>
                                    </div>
                                </div>
                                <p><b>Basic usage</b></p>
                                <p><a href = "#loading-datasets" onClick={() => setIsOpen(false)}>Loading datasets</a></p>
                                <p><a href = "#building-a-neural-network" onClick={() => setIsOpen(false)}>Building a neural network</a></p>
                                <p><a href = "#save-and-load-models" onClick={() => setIsOpen(false)}>Saving and loading models</a></p>
                                <p><a href = "#model-evaluation" onClick={() => setIsOpen(false)}>Model evaluation</a></p>
                                <p><a href="#templates" onClick={() => setIsOpen(false)}>Templates</a></p>
                                <p><a href="#custom-optimizers" onClick={() => setIsOpen(false)}>Creating custom optimizers</a></p>
                                <p><a href="#custom-schedulers" onClick={() => setIsOpen(false)}>Custom Schedulers</a></p>
                                <p><a href = "#visualizer-plugins" onClick={() => setIsOpen(false)}>Visualizer Plugins</a></p>
                            </div>
                        </div>
                    </div>
                </SideDrawer>

                <div className="nav toHide" >
                    <p className="animated-orange-underline" onClick={() => navigate("/")}>Overview</p>
                    <p className="animated-orange-underline  current-highlighted">Guide</p>
                    <p className="animated-orange-underline" onClick={() => navigate("/models")}>Models</p>
                    <p className="animated-orange-underline" onClick={() => navigate('/demo')}>Demos</p>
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
            
            <div className="top-ribbon">
                <div className="ribbon-nav">
                    <p className="animated-orange-underline current-highlighted">NodeJS</p>
                    <p className="animated-orange-underline" onClick={() => navigate('/javascript-browser')}>Browser-based</p>
                </div>
            </div>
            <div className="ribbon">
                <p>Javascript (NodeJS)</p>
            </div>

            <section className = "main-wrapper">
                <div className="navigation toHide" data-lenis-prevent>
                    <aside className="navigation-container">
                        <p><a href = "#installation">Installation guide</a></p>
                        <p><a href = "#getting-started">Getting Started</a></p>
                        <p><a href = "#APIs">APIs</a></p>
                        <p><a href = "#classes-and-namespaces">Classes and Namespaces</a></p>
                        <div>
                            <p><b>Core</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#neurex"><code>Neurex</code></a></p>
                                <div style={{marginLeft:'20px'}}>
                                    <p><a href = "#load-saved-model"><code>nrx.loadSavedModel</code></a></p>
                                    <p><a href = "#save_model"><code>nrx.saveModel</code></a></p>
                                    <p><a href = "#configure"><code>nrx.configure</code></a></p>
                                    <p><a href = "#sequential-build"><code>nrx.sequentialBuild</code></a></p>
                                    <p><a href = "#model-summary"><code>nrx.modelSummary</code></a></p>
                                    <p><a href = "#get-tensor-shape"><code>nrx.getTensorShape</code></a></p>
                                    <p><a href = "#get-input-size"><code>nrx.getInputSize</code></a></p>
                                    <p><a href = "#get-model-config"><code>nrx.get_model_config</code></a></p>
                                    <p><a href = "#get-miscellaneous-data"><code>nrx.get_miscellaneous_data</code></a></p>
                                    <p><a href = "#train"><code>nrx.train</code></a></p>
                                    <p><a href = "#predict"><code>nrx.predict</code></a></p>
                                    <p><a href = "#pop"><code>nrx.pop</code></a></p>
                                    <p><a href = "#add-layer"><code>nrx.add_layer</code></a></p>
                                    <p><a href = "#set-params"><code>nrx.setParams</code></a></p>
                                    <p><a href = "#release-mem"><code>nrx.releaseMem</code></a></p>
                                    <p><a href = "#feedforward"><code>nrx.feedforward</code></a></p>
                                    <p><a href = "#get-output-layer-delta"><code>nrx.getOutputLayerDelta</code></a></p>
                                    <p><a href = "#backpropagation"><code>nrx.backpropagation</code></a></p>
                                    <p><a href = "#update-params"><code>nrx.updateParams</code></a></p>
                                    <p><a href = "#zero-grads"><code>nrx.zero_grads</code></a></p>
                                    <p><a href="#onnx-export"><code>nrx.export_to_ONNX</code></a></p>
                                </div>
                                <p><a href="#layers"><code>Layers</code></a></p>
                                <div style={{marginLeft:'20px'}}>
                                    <p><a href = "#input-shape"><code>layer.inputShape</code></a></p>
                                    <p><a href = "#connected-layer"><code>layer.connectedLayer</code></a></p>
                                    <p><a href = "#convolutional-layer"><code>layer.convolutionalLayer</code></a></p>
                                    <p><a href = "#embedding-layer"><code>layer.embeddingLayer</code></a></p>
                                    <p><a href = "#max-pool"><code>layer.maxPooling</code></a></p>
                                    <p><a href = "#recurrent-cell"><code>layer.recurrentCell</code></a></p>
                                    <p><a href = "#transpose-conv"><code>layer.transConvLayer</code></a></p>
                                    <p><a href = "#reshape"><code>layer.reshape</code></a></p>
                                    <p><a href = "#simple-attention"><code>layer.simpleAttention</code></a></p>
                                    <p><a href = "#multi-head-attention"><code>layer.multiHeadAttention</code></a></p>
                                    <p><a href = "#layer-norm"><code>layer.layerNorm</code></a></p>
                                    <p><a href = "#residual-start"><code>layer.residualStart</code></a></p>
                                    <p><a href = "#residual-start"><code>layer.residualEnd</code></a></p>
                                </div>
                            </div>
                            
                            <p><b>Data Handling</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#csvdatahandler"><code>CsvDataHandler</code></a></p>
                                <p><a href="#minmaxscaler"><code>MinMaxScaler</code></a></p>
                            </div>
                            
                            <p><b>Preprocessing</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#load_images_from_directory"><code>load_images_from_directory</code></a></p>
                                <p><a href="#load_single_image"><code>load_single_image</code></a></p>
                                <p><a href="#load_multiple_images"><code>load_multiple_images</code></a></p>
                                <p><a href="#split_dataset"><code>split_dataset</code></a></p>
                                <p><a href="#onehotencoded"><code>OneHotEncoded</code></a></p>
                                <p><a href="#integerlabeling"><code>IntegerLabeling</code></a></p>
                                <p><a href="#binarylabeling"><code>BinaryLabeling</code></a></p>
                                <p><a href="#buildVocab"><code>buildVocab</code></a></p>
                                <p><a href="#buildWord2Id"><code>buildWord2Id</code></a></p>
                                <p><a href="#Encode"><code>Encode</code></a></p>
                            </div>

                            <p><b>Math Ops</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#element-wise-mul"><code>element_wise_mul</code></a></p>
                                <p><a href="#element-wise-sub"><code>element_wise_sub</code></a></p>
                                <p><a href="#scaleDiff"><code>scaleDiff</code></a></p>
                                <p><a href="#relu"><code>relu</code></a></p>
                                <p><a href="#sigmoid"><code>sigmoid</code></a></p>
                                <p><a href="#tanh"><code>tanh</code></a></p>
                                <p><a href="#softmax"><code>softmax</code></a></p>
                                <p><a href="#linear"><code>linear</code></a></p>
                            </div>

                            <p><b>Optimizers</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#Adam"><code>Adam</code></a></p>
                                <p><a href="#SGD"><code>SGD</code></a></p>
                                <p><a href="#RMSprop"><code>RMSprop</code></a></p>
                            </div>

                            <p><b>Schedulers</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#step-decay"><code>stepDecay</code></a></p>
                                <p><a href="#exponential-decay"><code>exponentialDecay</code></a></p>
                                <p><a href="#cosine-annealing"><code>cosineAnnealing</code></a></p>
                                <p><a href="#reduce-on-plateau"><code>reduceOnPlateau</code></a></p>
                            </div>

                            <p><b>Gradient Normalizers</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#clip-gradient"><code>clipGradient</code></a></p>
                            </div>
                            
                            <p><b>Evaluation metrics</b></p>
                            <div style={{marginLeft:'10px'}}>
                                <p><a href="#regressionmetrics"><code>RegressionMetrics</code></a></p>
                                <p><a href="#classificationmetrics"><code>ClassificationMetrics</code></a></p>
                            </div>
                        </div>
                        <p><b>Basic usage</b></p>
                        <p><a href = "#loading-datasets">Loading datasets</a></p>
                        <p><a href = "#building-a-neural-network">Building a neural network</a></p>
                        <p><a href = "#save-and-load-models">Saving and loading models</a></p>
                        <p><a href = "#model-evaluation">Model evaluation</a></p>
                        <p><a href="#templates">Templates</a></p>
                        <p><a href="#custom-optimizers">Creating custom optimizers</a></p>
                        <p><a href="#custom-schedulers">Custom Schedulers</a></p>
                        <p><a href = "#visualizer-plugins">Visualizer Plugins</a></p>
                    </aside>
                </div>

                <div className="main-container" style={{padding: '5%', overflowX:"hidden"}}>

                    <Installation/>

                    <GettingStarted/>

                    <API/>

                    <LayersAPI/>

                    <DataHandlingAPIS/>

                    <PreprocessorAPIs/>

                    <MathOpsAPIs/>

                    <Optimizers/>

                    <Schedulers/>

                    <GradientNorms/>

                    <EvaluatorAPIs/>

                    <LoadingDatasets/>

                    <BuildingNeuralNetwork/>

                    <SaveAndLoad/>

                    <ModelEvalFunc/>

                    <TemplatedModel/>

                    <CustomOptimizers/>

                    <CustomSchedulers/>

                    <VisualizerPlugins/>


                </div>

                <div className="bottom-btn-container">
                    <button className="scrollTop-btn" onClick={scrollTop}><FontAwesomeIcon icon={faChevronUp}/></button>
                </div>
            </section>

            <Footer/>
        </>
    );
}