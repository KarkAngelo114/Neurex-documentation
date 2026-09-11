

export const TemplatedModel = () => {
    return (
        <div id = "templates" className="content-box">
            <h1 className="orange-accent-underline">Templates</h1>
            <p>
                Building neural networks from scratch can be overwhelming, especially when you need to decide how many layers to stack, 
                which activation unctions to use, and how to structure your model. Neurex provides pre-configured neural network templates 
                that serve as building blocks for common machine learning tasks. These templates are drop-in architectures that already 
                follow best practices and conventions. Rather than manually specifying every layer, you can leverage a template as the 
                foundation of your model and customize it as needed.
            </p>
            <p>
                When dropping in templated networks into the <code>sequentialBuild()</code>, you must use a spread operator (<code>...</code>). 
                This is because the function only accepts 1D array, but the template functions returns an array. So, you must use the operator to spread
                the layer configuration objects returned by the template function.
            </p>

            <p>Below are some available templated architectures you can use.</p>
            <br/>

            <p className="function_name"><b><code>simpleNeuralNetwork()</code></b></p>
            <p>A straightforward multilayer perceptron ideal for getting started or handling structured (non-image) data.</p>
            <ul>
                <li>Architecture: 3 hidden layers with 5 neurons each</li>
                <li>Activation: ReLU for all hidden layers</li>
                <li>Best for: Tabular datasets, regression, binary/multi-class classification</li>
            </ul>

            <p>Example usage</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers, templates } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers()

    nrx.sequentialBuild([
        layer.inputShape({features: 3}),
        ...templates.simpleNeuralNetwork(), // this consists of 3 hidden layers having 5 neurons each
        layer.connectedLayer('sigmoid', 1)
    ]);

})(); 
`}  
                </code>
            </pre>

            <p className="function_name"><b><code>simpleCNN(isHeadless: Boolean)</code></b></p>
            <p>A compact convolutional neural network perfect for image classification tasks without excessive complexity.</p>
            <ul>
                <li>Architecture: 2 convolutional layers → max pooling → 3 fully-connected layers</li>
                <li>Activation: ReLU on convolutional layers</li>
                <li>Padding: "same" for convolutions, "valid" for pooling</li>
                <li>Best for: Image classification on smaller datasets (e.g. is the famous MNIST dataset)</li>
            </ul>

            <p>Parameters</p>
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
                            <td style={{padding: '8px 12px'}}><code>isHeadless</code></td>
                            <td style={{padding: '8px 12px'}}><code>Boolean</code></td>
                            <td style={{padding: '8px 12px'}}>
                               if set to <code>true</code>, it will only return the extractor layers (convolution and max pooling layers). Default value is <code>false</code>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p>Example usage</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers, templates } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers()

    nrx.sequentialBuild([
        layer.inputShape({height: 224, width: 224, depth: 3}),
        ...templates.simpleCNN(), // drops in a simple convolutional neural network
        layer.connectedLayer(3,'softmax')
    ]);

})(); 
`}  
                </code>
            </pre>

            <p>Example usage (headless)</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers, templates } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers()

    nrx.sequentialBuild([
        layer.inputShape({height: 224, width: 224, depth: 3}),
        ...templates.simpleCNN(true), // drops in a simple convolutional neural network with no connected layers (headless)
        ...templates.vanillaRNN(30), // drops in a vanilla RNN with 30 units each 3 cells
        layer.connectedLayer(3,'softmax')
    ]);

})(); 
`}  
                </code>
            </pre>

            <p className="function_name"><b><code>VanillaRNN(units_per_cell: Number, activation_function: String)</code></b></p>
            <p>A minimal vanilla recurrent neural network with 3 recurrent cells.</p>
            <ul>
                <li>Architecture: 3 recurrent cells, each will have the same number of units and activation function per cell</li>
                <li>Activation: Default is <code>tanh</code> but can be configurable</li>
                <li>Best for: Sequential data and text processing</li>
            </ul>

            <p>Parameters</p>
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
                            <td style={{padding: '8px 12px'}}><code>units_per_cell</code></td>
                            <td style={{padding: '8px 12px'}}><code>Number</code></td>
                            <td style={{padding: '8px 12px'}}>
                               number of units per recurrent cells. Default is <code>3</code>
                            </td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>activation_function</code></td>
                            <td style={{padding: '8px 12px'}}><code>String</code></td>
                            <td style={{padding: '8px 12px'}}>
                               activation function to be used by recurrent cells. Default is <code>tanh</code>.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p>Example usage</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers, templates } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers();

    const MAX_SEQUENCE = 10;
    const VOCAB_SIZE = 5000
    const EMBEDDING_DIM = 20;

    nrx.sequentialBuild([
        layer.embeddingLayer(VOCAB_SIZE, EMBEDDING_DIM, MAX_SEQUENCE),
        ...templates.vanillaRNN(30), // adds a vanilla RNN with 30 units each cells
        layer.connectedLayer(1, 'sigmoid'),
    ]);

})(); 
`}  
                </code>
            </pre>

            <br/>
            <p>All templated neural network architectures doesn't have input layer nor a predefined output layer so that you can add your own.</p>
        </div>
    );
}