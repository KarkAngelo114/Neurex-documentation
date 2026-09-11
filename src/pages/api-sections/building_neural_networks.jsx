

export const BuildingNeuralNetwork = () => {
    return (
        <div id="building-a-neural-network" className="content-box">
            <h1 className="orange-accent-underline">Building a neural network</h1>
            <p>
                This section shows you basic usage of Neurex and how you build your network through <b>layer stacking</b>.
            </p>
            <p>
                Layer stacking can be done using the <code>sequentialBuild()</code> method. This allows you to stack layers sequentially.
            </p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex } = require('neurex');

(() => {
    const nrx = new Neurex();

    nrx.sequentialBuild([
        // your layers here
    ]);
})();
`}
                </code>
            </pre>

            <p>Attempting to train without creating your network will cause this error:</p>
            <pre>
                <code style={{ backgroundColor: '#000000', color: 'white' }}>
{`Error: [ERROR]------- No layers constructed
    at Neurex.train (C:/project/neurex/core/core.js:395:44)
    at run (C:/project/mnist.js:31:15)

Node.js v22.11.0`}
                </code>
            </pre>

            <p>
                If you attempt to build your network after loading your model, it will skip sequential building and use the loaded model instead.
            </p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex } = require('neurex');

(() => {
    const nrx = new Neurex();

    nrx.loadSavedModel("model.nrx");

    // Skips sequential building and use the loaded model instead.
    nrx.sequentialBuild([
        // your layers here
    ]);
})();
`}
                </code>
            </pre>

            <div style={{ fontFamily: 'monospace', background: 'black', color: 'orange', padding: '20px' }}>
                <p>[INFO]------- Skipping sequential build:</p>
                <p>reason:</p>
                <p>There/you might have loaded a model already. Please check if already load a model.</p>
            </div>

            <p>
                To add layers, you would need the <code>Layers</code> class. Now in building your network, you would need to think what kind of network you want to build.
                If you're working it non-spatial data (structured or tabularized), you would only need to build networks that works on those types of data (e.g. building a fully connected networks).
                However, if your working with spatial data like images, consider adding convolutial layers to build a CNN.
            </p>
            <p>
                In building any networks, the first layer should always be the <code>inputShape()</code> as this represets the input layer and tells the network about the size of your inputs.
            </p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(() => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ features: 4 }), // or layer.inputShape({ height: 28, width: 28, depth:1 }) if you're working with images
        // other layers....
    ]);
})();
`}
                </code>
            </pre>

            <p>Neurex supports training standard artificial neural networks, convolutional neural networks (traditional) and even Recurrent Neural Networks (vanilla)</p>
            <p>Standard Aritifical Neural Networks:</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(() => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ features: 4 }),
        layer.connectedLayer(5),
        layer.connectedLayer(5),
        layer.connectedLayer(3, 'softmax')
    ]);
})();
`}
                </code>
            </pre>

            <p>Traditional Convolutional Neural Networks:</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(() => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth: 1 }),
        layer.convolutionalLayer(2, 1, [3, 3], 'relu', 'valid'),
        layer.convolutionalLayer(4, 2, [4, 3], 'relu', 'same'),
        layer.convolutionalLayer(6, 1, [3, 4], 'relu', 'valid'),
        layer.connectedLayer(5),
        layer.connectedLayer(5),
        layer.connectedLayer(10, 'softmax')
    ]);
})();
`}
                </code>
            </pre>

            <p>Recurrent Neural Networks (Vanilla):</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(() => {
    const nrx = new Neurex();
    const layer = new Layers();

    const MAX_SEQUENCE = 10;
    const VOCAB_SIZE = 5000;
    const EMBEDDING_DIM = 20;

    nrx.sequentialBuild([
        layer.embeddingLayer(VOCAB_SIZE, EMBEDDING_DIM, MAX_SEQUENCE),
        layer.recurrentCell(15, 'tanh', true),
        layer.recurrentCell(15, 'tanh', true),
        layer.recurrentCell(15, 'tanh', true),
        layer.connectedLayer(1, 'sigmoid')
    ]);

    // you can actually make the recurrent cell an output layer. But connecting it to
    // the connected layer is the good practice.
})();
`}
                </code>
            </pre>

            <p>Once you have constructed your network, you can start the training loop</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth: 1 }),
        layer.convolutionalLayer(2, 1, [3, 3], 'relu', 'valid'),
        layer.convolutionalLayer(4, 2, [4, 3], 'relu', 'same'),
        layer.convolutionalLayer(6, 1, [3, 4], 'relu', 'valid'),
        layer.connectedLayer(5),
        layer.connectedLayer(5),
        layer.connectedLayer(10, 'softmax')
    ]);

    await nrx.train(X_train, Y_train, 'categorical_cross_entropy', 500, 25);
})();
`}
                </code>
            </pre>

            <p>
                Using <code>pop()</code> and <code>add_layer()</code> is very handy on transfer learning. You can do this by removing the layers starting at the end using <code>pop()</code> and
                appending a new layer to the existing architecture using <code>add_layer()</code> methods.
            </p>

            <p>
                Removing a layer using <code>pop()</code> can alter the model structure because it modifies in place. This is helpful when using an existing pre-trained model and training it for other dataset.
            </p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth: 1 }),
        layer.convolutionalLayer(2, 1, [3, 3], 'relu', 'valid'),
        layer.convolutionalLayer(4, 2, [4, 3], 'relu', 'same'),
        layer.convolutionalLayer(6, 1, [3, 4], 'relu', 'valid'),
        layer.connectedLayer(5),
        layer.connectedLayer(5),
        layer.connectedLayer(10, 'softmax')
    ]);

    nrx.pop(); // <- removes the last layer
    await nrx.train(X_train, Y_train, 'categorical_cross_entropy', 500, 25);
})();
`}
                </code>
            </pre>

            <p>Will also work after loading a model</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.loadSavedModel('model.nrx');

    nrx.pop();

    await nrx.train(X_train, Y_train, 'categorical_cross_entropy', 500, 25);
    const predictions = nrx.predict(Y_train);
    nrx.saveModel('model');
})();
`}
                </code>
            </pre>

            <p>You can check the changes after building or loading a model and after popping using <code>modelSummary()</code></p>

            <p>
                Adding a new layer/s can be done using <code>add_layer()</code>. You would need the layer data from the <code>Layers</code> class which returns layer data to be added to the existing model.
                This will initiate untrained parameters.
            </p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth: 1 }),
        layer.convolutionalLayer(2, 1, [3, 3], 'relu', 'valid'),
        layer.convolutionalLayer(4, 2, [4, 3], 'relu', 'same'),
        layer.convolutionalLayer(6, 1, [3, 4], 'relu', 'valid'),
        layer.connectedLayer(5),
        layer.connectedLayer(5),
        layer.connectedLayer(10, 'softmax')
    ]);

    nrx.pop(); // <- removes the last layer
    nrx.add_layer(layer.connectedLayer(1, 'sigmoid')); // <- append a new layer

    await nrx.train(X_train, Y_train, 'binary_cross_entropy', 500, 25);
})();
`}
                </code>
            </pre>

            <p>Will also work after loading a model</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {
    const nrx = new Neurex();
    const layer = new Layers();

    nrx.loadSavedModel('model.nrx');

    nrx.pop(); // <- removes the last layer
    nrx.add_layer(layer.connectedLayer(1, 'sigmoid')); // <- append a new layer

    await nrx.train(X_train, Y_train, 'binary_cross_entropy', 500, 25);
    const predictions = nrx.predict(Y_train);
    nrx.saveModel('model');
})();
`}
                </code>
            </pre>

            <p>You can check the changes after building or loading a model and after popping using <code>modelSummary()</code></p>
        </div>
    );
};