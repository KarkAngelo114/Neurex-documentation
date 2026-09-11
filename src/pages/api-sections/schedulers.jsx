

export const Schedulers = () => {
    return (
        <div id="schedulers" className="content-box">
            <h1 className="orange-accent-underline">Learning Rate Schedulers</h1>
            <p>
                Learning rate schedulers are smart tools that automatically change a model's learning speed during training. They use a high speed at first to learn fast, and a slow speed later to fine-tune details. This helps the model perform better and avoid mistakes.
            </p>
            <p>
                Some built in learning rate schedulers are <code>stepDecay()</code>, <code>exponentialDecay()</code>, <code>cosineAnnealing()</code>, and <code>reduceOnPlateau()</code>. These learning rate schedulers can be plugged to the <code>configure()</code> method. Each has different purpose and effects on training behavior.
            </p>
            <p>
                All learning rate schedulers are under the <code>schedulers</code> namespace
            </p>
            <br />
            <br />

            <p className="function_name" id = "step-decay">
                <b><code>stepDecay(dropFactor: number, dropEvery: number)</code></b>
            </p>
            <p>Reduces the learning rate by a fixed factor after a set number of epochs.</p>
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
                            <td style={{ padding: '8px 12px' }}><code>dropFactor</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                A drop factor in a learning rate scheduler is the multiplier used to reduce the learning rate. Default value is <code>0.5</code>.
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>dropEvery</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                Is a custom parameter used in step-decay learning rate schedulers to define the number of epochs or steps that pass before the learning rate drops by a specific multi-factor value. Default value is <code>10</code>.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Usage:</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, schedulers } = require('neurex');

(() => {

    const nrx = new Neurex();

    nrx.configure({
        lr_scheduler: schedulers.stepDecay()
    })

})();
`}
                </code>
            </pre>

            <p className="function_name" id = "exponential-decay">
                <b><code>exponentialDecay(decayRate: number)</code></b>
            </p>
            <p>Multiplies the learning rate by a decay constant raised to the power of the epoch or step.</p>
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
                            <td style={{ padding: '8px 12px' }}><code>decayRate</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                is a multiplier factor that scales down the learning rate at each step or epoch. Default value is <code>0.96</code>.
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>dropEvery</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                Is a custom parameter used in step-decay learning rate schedulers to define the number of epochs or steps that pass before the learning rate drops by a specific multi-factor value. Default value is <code>10</code>.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Usage:</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, schedulers } = require('neurex');

(() => {

    const nrx = new Neurex();

    nrx.configure({
        lr_scheduler: schedulers.exponentialDecay()
    })

})();
`}
                </code>
            </pre>

            <p className="function_name" id = "cosine-annealing">
                <b><code>cosineAnnealing(totalEpochs: number, minLR: number)</code></b>
            </p>
            <p>Follows the shape of a cosine function to lower the learning rate smoothly to a minimum value.</p>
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
                            <td style={{ padding: '8px 12px' }}><code>totalEpochs</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The total number of epochs or steps over which the learning rate should decay following a cosine schedule.
                            </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                            <td style={{ padding: '8px 12px' }}><code>minLR</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Number</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                The minimum learning rate to decay toward.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Usage:</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, schedulers } = require('neurex');

(() => {

    const nrx = new Neurex();

    nrx.configure({
        lr_scheduler: schedulers.cosineAnnealing()
    })

})();
`}
                </code>
            </pre>

            <p className="function_name" id = "reduce-on-plateau">
                <b><code>reduceOnPlateau(config: ReduceOnPlateauConfig)</code></b>
            </p>
            <p>Monitors a validation metric (like loss) and lowers the learning rate only when progress stops.</p>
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
                            <td style={{ padding: '8px 12px' }}><code>config</code></td>
                            <td style={{ padding: '8px 12px' }}><code>Object</code></td>
                            <td style={{ padding: '8px 12px' }}>
                                Reduce on plateau config. <br /> Example config: <br /> <br />
                                <code>
                                    {`{
                                        factor: 0.2, patience: 20, minLR: 0.00000001
                                    }`}
                                </code>
                                <p>Where:</p>
                                <ul>
                                    <li>factor - Reduces the learning rate by multiplying it by this value. Default value is <code>0.5</code></li>
                                    <li>patience - Counts the number of epochs to wait with no improvement in the monitored metric before making a reduction. Default value is <code>5</code></li>
                                    <li>minLR - Sets a lower bound on the learning rate so it does not drop below this specific value. Default value is <code>1e-6</code></li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p>Usage:</p>
            <pre>
                <code className="language-js" style={{ backgroundColor: '#000000' }}>
{`
const { Neurex, schedulers } = require('neurex');

(() => {

    const nrx = new Neurex();

    nrx.configure({
        lr_scheduler: schedulers.reduceOnPlateau({factor: 0.2, patience: 20, minLR: 0.00000001})
    })

})();
`}
                </code>
            </pre>
        </div>
    );
}