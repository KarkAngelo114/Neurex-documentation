
export const CustomOptimizers = () => {
    return (
        <div id="custom-optimizers" className="content-box">
            <h1 className="orange-accent-underline">Custom Optimizers</h1>
            <p>
                Custom optimizers in deep learning are user-defined algorithms that dictate how a neural network's weights and biases update based on calculated gradients.
            </p>
            <p>
                Neurex doesn't limit you out in using built-in optimizers. Thanks to its flexible configuration API, you can plug in your own custom optimizer function to the <code>configure()</code> method, just like how you use the built-in optimizers.
                It is highly encourage to experiment your own too if you have your own proposed optimizer. However, unlike built-in optimizers having their own dedicated native bindings, plugging your own optimizer will be written in pure Javascript only, 
                unless you create your own bindings as well.
            </p>
            <p>
                To plug one, you simply need to create your own <b>factory function</b> of your optimizer. The example below is how a factory function should look like
            </p>

            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex } = require('neurex');

function MyOptimizer() {
    return function NewCustomOptimizer(data) {
        const { params, grads, state: state = {}, lr } = data; // destructure to extract the data use for computation

        // your actual implementation.


        // ALWAYS RETURN UPDATED PARAM AND STATE
        return {
            params: params,
            state: state,
        };
    };
}

(() => {
    const nrx = new Neurex();

    nrx.configure({
        optimizer: MyOptimizer(),
        /* other configs */
    });
})();
`}
                </code>
            </pre>
            <p>
                The higher order function (closure) is what you plug in to the <code>configure()</code> method. The returned function is what the core training loop uses
                during training. The returned function (the inner one) is always expected to accept an <code>Object</code> argument where you can destructure it to get the data needed
                for implementing your own optimizer.
            </p>
            <p>
                Below is the breakdown of what the <code>Object</code> data is actually holding from the main engine to your custom optimizer:
            </p>
            <div style={{ overflowX: 'auto' }}>
                <table className="api-param-table">
                    <thead>
                        <tr style={{ borderBottom: '2px solid #e0e0e0', textAlign: 'left' }}>
                            <th style={{ padding: '8px 12px' }}>Name</th>
                            <th style={{ padding: '8px 12px' }}>Type</th>
                            <th style={{ padding: '8px 12px' }}>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>params</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Float32Array</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                These can be the weights or biases in a form of 1D array (Float32Array) of a layer
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>grads</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Float32Array</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                These are the gradients of weights and biases accumulated throughout a batch. Same to <code>params</code>, these are 1D array (Float32Array)
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>state</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Object</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                These objects are usually empty at the very fist step of training. You can populate it like adding a memory so later you can reuse it. Ideal if your optimizer need past context for updating parameters.<br /><br />Example: <code>state.memory = new Float32Array(params.length);</code>
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>lr</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                learning rate value. Can be updated by a <code>lr_scheduler</code> if you added it in the <code>configure()</code> method.
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>previousEpochLoss</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The loss of the previous epoch
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>current_epoch</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The current epoch
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>batchSize</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The size of every batch samples
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>totalEpoch</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The total epoch the model will be trained on
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>trainingFeatureSize</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The size of features to train on
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>
            <p>
                Every optimizers is always expected to return an object which contains updated <code>params</code> and <code>state</code> as shown in the example.
            </p>
        </div>
    );
};