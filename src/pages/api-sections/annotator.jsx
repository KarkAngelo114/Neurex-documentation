export const Annotator = () => {
    return (
        <>
            <div id="Annotator" className="sub-sections">
                <h2><code>Annotator</code></h2>
                <p>A special tool where you can semi-automate annotations for images or tabularized data through classifications. This will help you evaluate model performance and accuracy on classifying new and unseen data.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Annotator } = require('neurex');

const annotator = new Annotator();
`}
                    </code>
                </pre>
                <p>Within this class, there are core methods you can use such as:</p>

                <p className="function_name"><b><code>configure(config: Object)</code></b></p>
                <p>Set configuration for annotation.</p>
                <p>Parameters:</p>
                <div style={{overflowX: 'auto'}}>
                    <table className="api-param-table">
                        <thead>
                            <tr style={{borderBottom: '2px solid #e0e0e0', textAlign: 'left'}}>
                                <th style={{padding: '8px 12px'}}>Name</th>
                                <th style={{padding: '8px 12px'}}>Type</th>
                                <th style={{padding: '8px 12px'}}>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>model_path</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}><code>.nrx</code> model file to be loaded.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>target_directory</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>Target directory of images.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>classes</code></td>
                                <td style={{padding: '8px 12px'}}><code>Array</code></td>
                                <td style={{padding: '8px 12px'}}>Array of class names.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
annotator.configure({
    model_path: 'model.nrx',
    target_directory_path: 'path/to/images',
    classes: ["class1", "class2", "class3", /* and so on*/]
});
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>init()</code></b></p>
                <p>Initialize instances, loading the model and setting internal variables.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
annotator.init();
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>imageClassifier()</code></b></p>
                <p>Prepares data and internal variables for annotation.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
annotator.imageClassifier();
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>image_classify()</code></b></p>
                <p>Starts the annotation process. Automatically classifies images and sorts them based on the predicted class.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
annotator.image_classify();
`}
                    </code>
                </pre>
            </div>
        </>
    );
}