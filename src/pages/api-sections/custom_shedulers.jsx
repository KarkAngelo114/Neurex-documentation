

export const CustomSchedulers = () => {
    return (
        <div id = "custom-schedulers" className="content-box">
            <h1 className="orange-accent-underline">Custom Schedulers</h1>
            <p>Custom learning rate schedulers are user-defined algorithms that dynamically alter a model's learning rate during training.</p>

            <p>Just like how you can create your own optimizers, you can write your own schedulers too!</p>

            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex } = require('neurex');


function CustomScheduler() {
    return function scheduler(data) {
        // destructure to extract the data use for computation
        // tip: log the whole data object to know what the engine gives you for calculating new learning rate
        const {current_epoch, learning_rate, previousEpochLoss } = data;

        // your actual implementation...

        // ALWAYS RETURN NEWLY CALCULATED LEARNING RATE
        return updated_learning_rate;
    }
}

(() => {
    const nrx = new Neurex();

    nrx.configure({
        lr_scheduler: CustomScheduler(),
        /* other configs */
    });
})();
`}
                </code>
            </pre>

            <p>
                Below is the breakdown of what the <code>Object</code> data is actually holding from the main engine to your custom learning rate scheduler:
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
                            <td style={{ padding: '8px 12px' }}><code>current_epoch</code></td>
                            <td style={{ padding: '8px 12px' }}><code>number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The current epoch in training
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>learning_rate</code></td>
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
                            <td style={{ padding: '8px 12px' }}><code>initial_learning_rate</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                This is same as the learing rate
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
                Every custom schedulers always returns a newly calculated learning rate
            </p>
        </div>
    );
}