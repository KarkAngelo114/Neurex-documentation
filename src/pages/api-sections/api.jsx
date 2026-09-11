import { ClassesAndNamespaces } from "./classes-and-namespaces";

export const API = () => {
    return (
        <div id="APIs" className="content-box">
            <h1 className="orange-accent-underline">APIs</h1>
            <p>Learn what are the exposed functions that you can use and what they do.</p>
            <p>This library supports CommonJS and ESM module importing, allowing to work on different setup, whether using <code>require()</code> or using <code>import</code></p>

            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
// CommonJS
const { Neurex, Layers } = require('neurex');

// ES
import { Neurex, Layers } from 'neurex';

// choose only one type depends on your project structure
`}
                </code>
            </pre>

            <p>If you prefer clean imports rather than individual module imports, you can bind all module export object to a variable in <code>CommonJS</code> or create a single module namespace in <code>ES module</code> setups.</p>

            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
// CommonJS
const nrx = require('neurex');

const model = new nrx.Neurex();
const layer = new nrx.Layers();

// ES
import * as nrx from 'neurex';

const model = new nrx.Neurex();
const layer = new nrx.Layers();

`}
                </code>
            </pre>

            <ClassesAndNamespaces/>

            <div id="neurex">
                <h1 className="orange-accent-underline">Core classes</h1>
                <h2><code>Neurex</code></h2>
                <p>The <code>Neurex</code> class is the core class of the library. This is where the training loop, layer registry, saving/loading models, configuration, and inferencing function lives.</p>

                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`const nrx = new Neurex();`}
                    </code>
                </pre>
                <p>Within this class, there are core methods you can use such as:</p>

                <p className="function_name" id = "load-saved-model"><b><code>loadSavedModel(modelName: string)</code></b></p>
                <p>Use <code>loadSavedModel()</code> to load your trained model. Ensure that the model and the script that uses the Neurex module is in the same root project directory. Models are typically in <code>.nrx</code> file format. Note: You cannot load any other file format of models here.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`nrx.loadSavedModel('nrx-model.nrx');`}
                    </code>
                </pre>

                <p className="function_name" id="save_model"><b><code>saveModel(modelName: string, miscellaneous: any)</code></b></p>
                <p>Saves your model after training. This saves the trained parameters, layer definitions, network architecture and states</p>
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
                                <td style={{padding: '8px 12px'}}><code>modelName</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>The filename of your model.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>miscellaneous</code></td>
                                <td style={{padding: '8px 12px'}}><code>any</code></td>
                                <td style={{padding: '8px 12px'}}>Data that can be included to be saved in the model. Note: This may increase the model file size when adding miscellaneous.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`nrx.saveModel('nrx-model', anyData);`}
                    </code>
                </pre>

                <p className="function_name" id = "configure"><b><code>configure(NeurexConfig: Object)</code></b></p>
                <p>
                    This configure your network by initialize learning rate, optimizer to set and setting up checkpoint per epoch.
                    The method allows you to set the appropriate optimizer function, clip norm value, and learning rate scheduler.
                </p>
                <p>Config summary</p>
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
                                <td style={{padding: '8px 12px'}}><code>optimizer</code></td>
                                <td style={{padding: '8px 12px'}}><code>{'(params: any) => Function'}</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    Optimizer function to use. Learn more about <span><a href="#optimizers"><b>Optimizers</b></a></span>
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>lr_scheduler</code></td>
                                <td style={{padding: '8px 12px'}}><code>{'(params: any) => Function'}</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    Learning rate scheduler function. Learn more about <span><a href="#schedulers"><b>Schedulers</b></a></span>
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>learning_rate</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    Learning rate for training. Default: <code>0.001</code>
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>checkpoint_per_epoch</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    Set a checkpoint per N epochs. Every N epochs will save the model. (example: if you enter 10, then every 10 epochs will save the model)
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>mode</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    Set mode to <code>"cpu"</code>, <code>"gpu"</code> or <code>"auto"</code>. Default is <code>"cpu"</code>
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>onFloat32Module</code></td>
                                <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    If set to <code>true</code>, it won't use the compiled binaries, but instead uses pure JS Ops internally to perform computations. Default is <code>false</code>.
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>onChange_optimizer</code></td>
                                <td style={{padding: '8px 12px'}}><code>Object</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    On change config to automate changing of optimizer mid-training.
                                    <p>Config:</p>
                                    <ul>
                                        <li>optimizer - the optimizer function to use</li>
                                        <li>targetEpoch - set the epoch when to change the optimizer automatically.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>visualizerPlugins</code></td>
                                <td style={{padding: '8px 12px'}}><code>Function[]</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    Accepts an array of functions used to plug visualizer plugins
                                </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>gradient_normalizers</code></td>
                                <td style={{padding: '8px 12px'}}><code>Function[]</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    Accepts an array of functions used to plug gradient normalizer plugins
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
// (Note: most of these options are just optional. This is to show the full option object only)
nrx.configure({
    optimizer: optimizers.Adam(), // use built-in optimizers or plug your own optimizer function here!
    lr_scheduler: schedulers.stepDecay() // use built-in scheduler or plug your own!
    learning_rate: 0.0001, // learning rate value
    checkpoint_per_epoch: 10, // if set, it saved the model every N epoch.
    mode: "cpu", // "gpu" or "auto"
    onFloat32Module: true, // if set to true, it won't use its native bindings and rather use the JS implementation fallback

    // config to use Neurex auto-switch optimizer feature
    onChange_optimizer: {
        optimizer: optimizers.SGD(), // optimizer to use (use the built-in or plug your own)
        targetEpoch: 50 // when it reach the specific target epoch, it will swap the optimizer with the one you set in this config
    },

    visualizerPlugins: [ // visualizer plugins
        modelVisualizer(),
        lossVisualizer(),
        lossLandscapeVisualizer()
    ],

    // gradient normalizers
    gradient_normalizers: [
        gradientNormalizers.clipGradient()
    ]
});
`}
                    </code>
                </pre>
                <p>
                    If the native bindings was able to detect GPU compute, it will print a message that there's a GPU compute available to be utilized. Example below is when you run your training script on <a href="https://colab.research.google.com/?source=sh%2Fx%2Fsrp%2Fwr%2Fm1%2F0&kgs=0edb28c21003ab0a" style={{textDecoration: "underline"}}>Google Colab</a> while on T4 runtime
                </p>

                <div style={{fontFamily: 'monospace', background: "black", color: 'white', padding: '20px', textWrap: 'nowrap', overflow: 'auto'}}>
                    <pre>
{`
⚡ I, /content/drive/MyDrive/project/node_modules/neurex/gpu/gpu_init.js found a device Tesla T4 whose vendor is 
NVIDIA Corporation with a memory of 14.56 GB.
Compiling kernels...
Kernels successfully compiled...`}
                    </pre>
                </div>

                <p className="function_name" id = "sequential-build"><b><code>sequentialBuild(layer_data: object[])</code></b></p>
                <p>An interface where you can add layers here sequentially</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
nrx.sequentialBuild([
    // layers here
]);
`}
                    </code>
                </pre>

                <p className="function_name" id = "model-summary"><b><code>modelSummary()</code></b></p>
                <p>Shows model architecture information</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
nrx.modelSummary();
`}
                    </code>
                </pre>
                <p>Example output:</p>
                <div style={{fontFamily: 'monospace', background: "black", color: 'white', padding: '20px', textWrap: 'nowrap', overflow: 'auto'}}>
                    <pre>
{`________________________________________________________________________________________________
                                         Model Summary
________________________________________________________________________________________________
Input size: 784
Input Shape: [28,28,1]
Number of layers: 10
Model ID: 197b5e7d-086a-4616-903a-1dd7b8f485a6
------------------------------------------------------------------------------------------------
Layer (type)            Output Shape              Activation    Parameters          Padding     
================================================================================================
Convolutional Layer     (14 x 14 x 2)             relu          18                  same        
Layer Normalization     (14 x 14 x 2)             None          784                 None        
Convolutional Layer     (7 x 7 x 4)               relu          72                  same        
Layer Normalization     (7 x 7 x 4)               None          392                 None        
Convolutional Layer     (4 x 4 x 6)               relu          216                 same        
Layer Normalization     (4 x 4 x 6)               None          192                 None        
Reshape                 (4 x 4 x 6)               None          0 (non-param)       None        
Connected Layer         (1 x 1 x 16)              relu          1,536               None        
Layer Normalization     (1 x 1 x 16)              None          32                  None        
Connected Layer         (1 x 1 x 10)              softmax       170                 None        
================================================================================================
Total learnable parameters: 3,440
Total size (MegaBytes): 0.01 MB
================================================================================================`}
                    </pre>
                </div>

                <p className="function_name" id = "get-tensor-shape"><b><code>getTensorShape()</code></b></p>
                <p>Get the input shape. Works only after loading a model or after sequential building</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
// assume the moded is trained on 100x100x3
nrx.loadSavedModel('Model.nrx');

const shape = nrx.getTensorShape();

console.log(shape); // [100, 100, 3]
`}
                    </code>
                </pre>

                <p className="function_name" id ="get-input-size"><b><code>getInputSize()</code></b></p>
                <p>The input size equivalent of number of features as input</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
// assume the moded is trained on 34 features
nrx.loadSavedModel('Model.nrx');

const size = nrx.getInputSize();

console.log(size); // 34
`}
                    </code>
                </pre>

                <p className="function_name"  id = "get_task_type"><b><code>get_task_type()</code></b></p>
                <p>Get the task type. Can be use to identify what model is trained on and what it is trained for.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
nrx.loadSavedModel('Model.nrx');

const task = nrx.get_task_type();

console.log(task); // regression | multi_class_classification | binary_classification
`}
                    </code>
                </pre>

                <p className="function_name" id = "get-miscellaneous-data"><b><code>get_miscellaneous_data()</code></b></p>
                <p>A method that allows you to retrieve other data saved along with model architecture data and parameters when saving a model after training.</p>
                <p>Model should be loaded first before calling this method otherwise it will return <code>null</code></p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
nrx.loadSavedModel('Model.nrx');

const data = nrx.get_miscellaneous_data();

console.log(data);
`}
                    </code>
                </pre>

                <p className="function_name" id = "train"><b><code>train(X_train: Number[][], Y_train: Number[][], loss: string, epoch: number, batch_size: number)</code></b></p>
                <p>Starts the training process loop.</p>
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
                                <td style={{padding: '8px 12px'}}><code>X_train</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>The datasets.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>Y_train</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Labels that correspond to a datapoint in the dataset.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>loss</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>Available loss functions: <b>binary_cross_entropy</b>, <b>categorical_cross_entropy</b>, <b>sparse_categorical_cross_entropy</b>, <b>mse</b>, and <b>mae</b>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>epoch</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>Number of iteration loops for training the model.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>batch_size</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>Defines the number of training samples processed in one forward/backward pass before updating model weights.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    Note: The loss function to be used depends on the formatting of your labels (Y_train). If you use <code>categorical_cross_entropy</code>, your labels must be one hot encoded. If you use <code>sparse_categorical_cross_entropy</code>, your labels must be integer-labeled. As for <code>binary_cross_entropy</code>, labels must be binary encoded (0s and 1s only).
                </p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
nrx.train(X_train, Y_train, "binary_cross_entropy", 1000, 12);
`}
                    </code>
                </pre>

                <p className="function_name" id = "predict"><b><code>predict(X_test: Number[][])</code></b></p>
                <p>Produces predictions based on the input data.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
nrx.predict(X_test);
`}
                    </code>
                </pre>

                <p className="function_name" id = "pop"><b><code>pop()</code></b></p>
                <p>Removes the last layer of the model including its initialized or trained parameters and optimizer states.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth: 1 }),
        /* other layers */
    ]);

    nrx.pop();

})();
`}
                    </code>
                </pre>

                <p className="function_name" id = "add-layer"><b><code>add_layer(layer: Object)</code></b></p>
                <p>Appends a new layer to an existing model architecture. Upon appending a new layer will initiate untrained parameters.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers } = require('neurex');

(async () => {

    const nrx = new Neurex();
    const layer = new Layers();

    nrx.sequentialBuild([
        layer.inputShape({ height: 28, width: 28, depth: 1 }),
        /* other layers */
    ]);

    nrx.add_layer(layer.connectedLayer(10, "relu"));

})();
`}
                    </code>
                </pre>

                <p className="function_name" id = "set-params"><b><code>setParams()</code></b></p>
                <p>Uploads all parameters in the global store. This method must be called first before executing <code>forward()</code>, <code>backpropagation()</code>, and <code>updateParams()</code> when writing custom training loop.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex } = require('neurex');

(async () => {
    const nrx = new Neurex();

    nrx.setParams();

})();
`}
                    </code>
                </pre>

                <p className="function_name" id = "release-mem"><b><code>releaseMem()</code></b></p>
                <p>is use to clear global store memory. This also calls a native function to clear compiled clKernels, clBuffers, clDevices, platforms, contexts, and queues.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex } = require('neurex');

(async () => {
    const nrx = new Neurex();

    nrx.releaseMem();

})();
`}
                    </code>
                </pre>

                <p className="function_name" id = "feedforward"><b><code>feedforward(input: Float32Array)</code></b></p>
                <p>Moves input data throughout layers, transforming the initial input to be fed to the next layer until it reaches the last layer</p>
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
                                <td style={{padding: '8px 12px'}}><code>input</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array</code></td>
                                <td style={{padding: '8px 12px'}}>Float32Array input vector</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p><b>Returns</b></p>
                <p><code>Predictions: Float32Array</code> - the output prediction of a single pass.</p>
                <p><code>activations: Float32Array[]</code> - output per layer</p>
                <p><code>zs Float32Array[]</code> - pre-activated (no activation function applied) output per layer. Use to calculate the derivative for the backward pass.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const {predictions, activations, zs} = nrx.feedforward(new Float32Array(input));
`}
                    </code>
                </pre>

                <p className="function_name" id = "get-output-layer-delta"><b><code>getOutputLayerDelta(predictions: Float32Array, actuals: number[], zs: Float32Array[], loss: string)</code></b></p>
                <p>Calculates the error of the output layer predictions towards the actuals or target outputs.</p>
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
                                <td style={{padding: '8px 12px'}}><code>predictions</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array</code></td>
                                <td style={{padding: '8px 12px'}}>output layer prediction of a sample </td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>actuals</code></td>
                                <td style={{padding: '8px 12px'}}><code>number[]</code></td>
                                <td style={{padding: '8px 12px'}}>target values to approximate</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>zs</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array[]</code></td>
                                <td style={{padding: '8px 12px'}}>these are pre-activated outputs (no activation function applied yet) during feedforward. These are used by derivative activation function to get the final delta to be projected backward.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>loss</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>loss function: `mse`, `mae`, `binary_cross_entropy`, `categorical_cross_entropy`, `sparse_categorical_cross_entropy`</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p><b>Returns</b></p>
                <p><code>loss: number</code> - calculated loss by a loss function</p>
                <p><code>outputLayerDelta: Float32Array</code> - the output error signal to be projected backward.</p>

                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const {loss, outputLayerDelta} = nrx.getOutputLayerDelta(predictions, actuals, zs, "mse");
`}
                    </code>
                </pre>

                <p className="function_name" id = "backpropagation"><b><code>backpropagation(activations: Float32Array[], zs: Float32Array[], outputLayerDelta: Float32Array)</code></b></p>
                <p>Performs the backpropagation loop, traversing the delta backward. Note: In order to properly accumulate gradients when writing custom training loop, you must implement mini-batch training to properly accumulate gradients across batches, otherwise the optimizer will update per sample.</p>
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
                                <td style={{padding: '8px 12px'}}><code>activations</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array[]</code></td>
                                <td style={{padding: '8px 12px'}}>these are the activation outputs every layer during feedfoward (returned by <code>feedforward()</code>)</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>zs</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array[]</code></td>
                                <td style={{padding: '8px 12px'}}>these are pre-activated outputs (no activation function applied yet) during feedforward. These are used by derivative activation function to get the final delta to be projected backward.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>outputLayerDelta</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array</code></td>
                                <td style={{padding: '8px 12px'}}>is the local error gradient calculated at the final layer, representing how much each output values is far from the actual values.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p><b>Returns</b></p>
                <p><code>accumulatedWeightGrads: Float32Array[]</code> - accumulated weights gradients</p>
                <p><code>accumulatedBiasGrads: Float32Array[]</code> - accumulated bias gradients</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const {accumulatedWeightGrads, accumulatedBiasGrads} = nrx.backpropagation(activations, zs, outputLayerDelta);
`}
                    </code>
                </pre>

                <p className="function_name" id = "update-params"><b><code>updateParams(accumulatedWeightGrads: Float32Array[], accumulatedBiasGrads: Float32Array[], options: object)</code></b></p>
                <p>Is the method to update the parameters of your model. Note: If you're writing your custom training loop and implementing mini-batch training, you showld call this method outside your batch loop.</p>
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
                                <td style={{padding: '8px 12px'}}><code>accumulatedWeightGrads</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array[]</code></td>
                                <td style={{padding: '8px 12px'}}>the accumulated weight gradients returned by `backpropagation()`</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>accumulatedBiasGrads</code></td>
                                <td style={{padding: '8px 12px'}}><code>Float32Array[]</code></td>
                                <td style={{padding: '8px 12px'}}>the accumulated bias gradients returned by `backpropagation()`</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>options</code></td>
                                <td style={{padding: '8px 12px'}}><code>object</code></td>
                                <td style={{padding: '8px 12px'}}>
                                    <p>update params options</p>
                                    <ul className="config-list">
                                        <li>batchSize - batch size value</li>
                                        <li>totalEpoch - the exact number of iterations</li>
                                        <li>previousEpochLoss - the loss of the previous epoch</li>
                                        <li>current_epoch - current epoch training epoch</li>
                                        <li>trainingFeatureSize - training feature size.</li>
                                        <li>optimizer - If set, it by will use the optimizer you've set in this option rather on the <code>configure()</code></li>
                                    </ul>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
nrx.updateParams(accumulatedWeightGrads, accumulatedBiasGrads, {
    batchSize: 10,
    totalEpoch: 1000,
    previousEpochLoss: 0.003943903,
    current_epoch: 200,
    trainingFeatureSize: input[0].length,
    optimizer: Adam()
});
`}
                    </code>
                </pre>

                <p className="function_name" id="onnx-export"><b><code>export_to_ONNX(filename: string)</code></b></p>
                <p>This allows you to export pre-trained weights of your neurex model to ONNX compatible format. Under the hood, it takes all the layer metadata and maps them to ONNX operators.</p>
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
                                <td style={{padding: '8px 12px'}}><code>filename</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>The filename of your model.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`nrx.export_to_ONNX('model');`}
                    </code>
                </pre>

                <p>To confirm that the conversion worked, you can inspect your ONNX model via <a style = {{color: "orangered", cursor:'pointer'}} href="https://netron.app/">Netron</a>, which is a visual viewer for neural network, deep learning, and machine learning models.</p>
                <img className="demo-image" src="netron.png"></img>
                <p>And that's it. You can use your ONNX model to run inference anywhere that supports ONNX runtimes. And an example of this is running your ONNX model to an <a style = {{color: "orangered", cursor:'pointer'}} href="https://github.com/Microsoft/onnxruntime#readme">ONNX runtime in NodeJS</a>.</p>

            </div>
        </div>
    );
}
