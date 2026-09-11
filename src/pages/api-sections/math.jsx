export const MathOpsAPIs = () => {
    return (
        <>
            <div id="basic-math" className="content-box">
                <h1 className="orange-accent-underline">Math Ops</h1>
                <p>Neurex exposes some math functions being used internally. They are all under the <code>math</code> namespace.</p>

                <h2 id="element-wise-mul"><b><code>element_wise_mul(flat_arr_1: Number[], flat_arr_2: Number[])</code></b></h2>
                <p>Takes two 1D arrays having same length and perform element-wise multiplication.</p>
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
                                <td style={{padding: '8px 12px'}}><code>flat_arr_1</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>flat_arr_2</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [1, 2, 3, 4, 5];
const b = [6, 7, 8, 9, 10];
const output = math.element_wise_mul(a, b);

console.log(output); // [ 6, 14, 24, 36, 50 ]
`}
                    </code>
                </pre>

                <h2 id="element-wise-sub"><b><code>element_wise_sub(flat_arr_1: Number[], flat_arr_2: Number[])</code></b></h2>
                <p>Use to subtract elements inside both arrays. Requires both arrays to have the same length.</p>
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
                                <td style={{padding: '8px 12px'}}><code>flat_arr_1</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>flat_arr_2</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [0.98, -0.23, 0.34, 0.32, -0.39];
const b = [-0.84, 0.37, 0.33, 0.19, 0.10];

const output = math.element_wise_sub(a, b);

console.log(output); // Float32Array(5) [1.82, -0.60, 0.00, 0.12, -0.49]
`}
                    </code>
                </pre>

                <h2 id="scaleDiff"><b><code>scaleDiff(arr1: Number[], arr2: Number[], arr3: Number[])</code></b></h2>
                <p>A function that takes 3 input arrays and performs subtraction of values from <code>arr1[i]</code> to <code>arr2[i]</code> then multiplies to <code>arr3[i]</code>.</p>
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
                                <td style={{padding: '8px 12px'}}><code>arr1</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>arr2</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>arr3</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [0.98, -0.23, 0.34, 0.32, -0.39];
const b = [-0.84, 0.37, 0.33, 0.19, 0.10];
const c = [0.23, 0.2, -1.32, 0.24, -0.24];

const output = math.scaleDiff(a, b, c);

console.log(output); // Float32Array(5) [0.41, -0.11, -0.01, 0.03, 0.11]
`}
                    </code>
                </pre>

                <h2 id="relu"><b><code>relu(arr: Number[])</code></b></h2>
                <p>ReLU (Rectified Linear Unit) is an activation function where all the values are passed the same and negative values are zeroed out.</p>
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
                                <td style={{padding: '8px 12px'}}><code>arr</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [1, 2, 3, 4, 5];
const output = math.relu(a);

console.log(output);
`}
                    </code>
                </pre>

                <h2 id="sigmoid"><b><code>sigmoid(arr: Number[])</code></b></h2>
                <p>Sigmoid is an activation function that squashes all values between 0 to 1. Ideal for binary classification tasks.</p>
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
                                <td style={{padding: '8px 12px'}}><code>arr</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [1, 2, 3, 4, 5];
const output = math.sigmoid(a);

console.log(output);
`}
                    </code>
                </pre>

                <h2 id="tanh"><b><code>tanh(arr: Number[])</code></b></h2>
                <p>Tanh (hyperbolic tangent) is an activation function that squashes all values between -1 to 1. Ideal for binary classification tasks.</p>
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
                                <td style={{padding: '8px 12px'}}><code>arr</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [1, 2, 3, 4, 5];
const output = math.tanh(a);

console.log(output);
`}
                    </code>
                </pre>

                <h2 id="softmax"><b><code>softmax(arr: Number[])</code></b></h2>
                <p>The softmax function is a mathematical tool that converts a vector of raw, real-numbered scores (logits) into a probability distribution, with values between 0 and 1 that sum up to exactly 1. This activation function is primarily used in the output layer.</p>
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
                                <td style={{padding: '8px 12px'}}><code>arr</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [1, 2, 3, 4, 5];
const output = math.softmax(a);

console.log(output);
`}
                    </code>
                </pre>

                <h2 id="linear"><b><code>linear(arr: Number[])</code></b></h2>
                <p>The linear activation function outputs the same inputs directly without non-linear transformation. This means that whatever is being passed here, the same will be the output.</p>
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
                                <td style={{padding: '8px 12px'}}><code>arr</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[]</code></td>
                                <td style={{padding: '8px 12px'}}>A flat array input.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { math } = require('neurex');

const a = [1, 2, 3, 4, 5];
const output = math.linear(a);

console.log(output);
`}
                    </code>
                </pre>
            </div>
        </>
    );
}