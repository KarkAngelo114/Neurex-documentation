

export const Optimizers = () => {
    return (
        <div id = "optimizers" className="content-box">
            <h1 className="orange-accent-underline">Optimizers</h1>
            <p>In deep learning, optimizers are algorithms that modify a neural network's parameters during training in order to reduce the model's prediction errors, which are measured by a loss function. Based on the gradients (partial derivatives) of the loss with respect to those weights, they decide how the model's weights are updated. Neural networks depend on iterative modifications to increase accuracy, so they couldn't learn efficiently without optimizers.</p>
            <p>Optimizers are under the <code>optimizers</code> namespace. </p>

            <p className="function_name" id = "Adam"><b><code>Adam(beta1: Number, beta2: Number, epsilon: Number)</code></b></p>
            <p>Is a popular algorithm used to train deep learning models. Note: tweaking this can heavily skew training behavior. </p>
            <div style={{overflowX:'auto'}}>
                <table className="api-param-table">
                    <thead>
                        <tr style={{borderBottom:'2px solid #e0e0e0', textAlign:'left'}}>
                            <th style={{padding:'8px 12px'}}>Name</th>
                            <th style={{padding:'8px 12px'}}>Type</th>
                            <th style={{padding:'8px 12px'}}>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>beta1</code></td>
                            <td style={{padding:'8px 12px'}}><code>Number</code></td>
                            <td style={{padding:'8px 12px'}}>
                                The exponential decay rate for the moving average of past gradients (the first moment or mean). Default value is <code>0.9</code>.
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>beta2</code></td>
                            <td style={{padding:'8px 12px'}}><code>Number</code></td>
                            <td style={{padding:'8px 12px'}}>
                                The exponential decay rate for the moving average of squared past gradients (the second moment or uncentered variance). Default value is <code>0.9999</code>.
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>epsilon</code></td>
                            <td style={{padding:'8px 12px'}}><code>Number</code></td>
                            <td style={{padding:'8px 12px'}}>
                                A tiny positive constant added to the denominator. Default value is <code>1e-8</code>.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, optimizers } = require('neurex');

(async () => {

    const nrx = new Neurex();

    nrx.configure({
        optimizer: optimizers.Adam()
    });

})(); 
`}  
                </code>
            </pre>

            <p className="function_name" id = "SGD"><b><code>SGD(momentum: Number)</code></b></p>
            <p>SGD or <code>Stochastic Gradient Descent</code> is a core machine learning algorithm that updates model weights using small data batches or single samples, controlled by a learning rate and optional momentum.</p>
            <div style={{overflowX:'auto'}}>
                <table className="api-param-table">
                    <thead>
                        <tr style={{borderBottom:'2px solid #e0e0e0', textAlign:'left'}}>
                            <th style={{padding:'8px 12px'}}>Name</th>
                            <th style={{padding:'8px 12px'}}>Type</th>
                            <th style={{padding:'8px 12px'}}>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>momentum</code></td>
                            <td style={{padding:'8px 12px'}}><code>Number</code></td>
                            <td style={{padding:'8px 12px'}}>
                                This hyperparameter dictates how much of the past gradient step is carried over to the current update. Default value is is <code>0.9</code>.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, optimizers } = require('neurex');

(async () => {

    const nrx = new Neurex();

    nrx.configure({
        optimizer: optimizers.SGD()
    });

})(); 
`}  
                </code>
            </pre>

            <p className="function_name" id = "RMSprop"><b><code>RMSprop(decayRate: number, epsilon: number)</code></b></p>
            <p><code>RMSprop</code> or (Root Mean Square Propagation) is an adaptive learning rate optimization algorithm designed to speed up and stabilize the training of deep neural networks.</p>
            <div style={{overflowX:'auto'}}>
                <table className="api-param-table">
                    <thead>
                        <tr style={{borderBottom:'2px solid #e0e0e0', textAlign:'left'}}>
                            <th style={{padding:'8px 12px'}}>Name</th>
                            <th style={{padding:'8px 12px'}}>Type</th>
                            <th style={{padding:'8px 12px'}}>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>decayRate</code></td>
                            <td style={{padding:'8px 12px'}}><code>Number</code></td>
                            <td style={{padding:'8px 12px'}}>
                                controls how fast the running average of past squared gradients forgets old information. Default value is <code>0.9</code>.
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>epsilon</code></td>
                            <td style={{padding:'8px 12px'}}><code>Number</code></td>
                            <td style={{padding:'8px 12px'}}>
                                A tiny positive constant added to the denominator. Default value is <code>1e-8</code>.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, optimizers } = require('neurex');

(async () => {

    const nrx = new Neurex();

    nrx.configure({
        optimizer: optimizers.RMSprop()
    });

})(); 
`}  
                </code>
            </pre>
        </div>
    );
}