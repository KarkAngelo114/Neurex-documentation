

export const SaveAndLoad = () => {
    return (
        <div id = "save-and-load-models" className="content-box">
            <h1 className="orange-accent-underline">Saving and loading models</h1>
            <p>Save your models by using <code>saveModel()</code> after training. This will save your network's parameters (weights and biases), model architecture, states, and other configurations.</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth:1}),
        layer.convolutionalLayer(2, 1, [3, 3], 'relu', 'valid'),
        layer.convolutionalLayer(4, 2, [4, 3], 'relu', 'same'),
        layer.convolutionalLayer(6, 1, [3, 4], 'relu', 'valid'),
        layer.connectedLayer(5),
        layer.connectedLayer(5),
        layer.connectedLayer(10, "softmax")
    ]);

    await nrx.train(X_train, Y_train, 'categorical_cross_entropy', 500, 25);

    nrx.saveModel('model');

})(); 
`}  
                </code>
            </pre>

            <p>And to load the model again for running inference or retraining, use <code>loadSavedModel()</code>. This will map back the model's architecture, states and parameters as well as other saved configurations.</p>
            <p>Note: when you attempt to load your model when there's a build, it will cause an error.</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth:1}),
        layer.convolutionalLayer(2, 1, [3, 3], 'relu', 'valid'),
        layer.convolutionalLayer(4, 2, [4, 3], 'relu', 'same'),
        layer.convolutionalLayer(6, 1, [3, 4], 'relu', 'valid'),
        layer.connectedLayer(5),
        layer.connectedLayer(5),
        layer.connectedLayer(10, "softmax")
    ]);

    nrx.loadSavedModel('model.nrx'); // ❌ will cause an error
    await nrx.train(X_train, Y_train, 'categorical_cross_entropy', 500, 25);
    nrx.saveModel('model');

})(); 
`}  
                </code>
            </pre>

            <div style={{fontFamily:'monospace', background:"black", color:'red', padding: '20px'}}>
                <p>[ERROR]------- Failed to load model.</p>
                <p>Reason:</p>
                <p>There's already a new network being built.</p>
            </div>

            <p>If there's no new network to build, loading models will work. Now you can retrain or use your model for inferencing.</p>

            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers();

    nrx.loadSavedModel('model.nrx');
    await nrx.train(X_train, Y_train, 'categorical_cross_entropy', 500, 25);
    const predictions = nrx.predict(Y_train);
    nrx.saveModel('model');

})(); 
`}  
                </code>
            </pre>

            <p>You can also add additional data when saving a model.</p>

            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers();

    const data = "some sample data"; 

    nrx.loadSavedModel('model.nrx');
    await nrx.train(X_train, Y_train, 'categorical_cross_entropy', 500, 25);
    const predictions = nrx.predict(Y_train);
    nrx.saveModel('model', data);

})(); 
`}  
                </code>
            </pre>

            <p>The data can be an a string, a number, or an object containing configs, etc. <i>Note: You may save other data besides model architecture and parameters but take note that it can increase the size of the file</i></p>
            <p>Upon loading it again you can use the <code>get_miscellaneous_data()</code> to get the stored data back.</p>
        </div>
    );
}