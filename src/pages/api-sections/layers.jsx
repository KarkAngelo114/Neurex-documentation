

export const LayersAPI = () => {
    return (
        <div id="layers">
            <h2><code>Layers</code></h2>
            <p>
                The <code>Layers</code> class contains collections of layer types that can be added to <code>sequentialBuild()</code> method.
                Adding layers will return layer definitions and store them inside the <code>Neurex</code> class internal variables.
            </p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`const layer = new Layers();`}
                </code>
            </pre>
            <p>Within this class, there are methods you can use such as:</p>

            <p className="function_name" id = "input-shape"><b><code>inputShape(config: Object)</code></b></p>
            <p>The input layer tells the network the shape of your inputs.</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.inputShape({ features: 8 })
`}
                </code>
            </pre>
            <p>Or</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.inputShape({ height: 28, width: 28, depth: 1 })
`}
                </code>
            </pre>

            <p className="function_name" id = "connected-layer"><b><code>connectedLayer(layer_size: number, activation_function: string, useBias: boolean)</code></b></p>
            <p>Allows you to build a layer with number of neurons and the activation function to use in a layer. Stacking more layers will build fully connected layers.</p>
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
                            <td style={{padding: '8px 12px'}}><code>layer_size</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>Set the number of neurons to this layer. Default is <code>5</code>.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>activation_function</code></td>
                            <td style={{padding: '8px 12px'}}><code>string</code></td>
                            <td style={{padding: '8px 12px'}}>Activation function to use in the layer. Default is <code>relu</code>.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>useBias</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>when set to <code>false</code>, the layer will not use bias and will skip bias initialization. Default value is <code>true</code>. </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.connectedLayer(5, "relu")
`}
                </code>
            </pre>

            <p className="function_name" id = "convolutional-layer"><b><code>convolutionalLayer(filters: number, strides: number, kernel_size: number[], activation_function: string, padding: string, useBias: boolean)</code></b></p>
            <p>Adds a convolutional layer.</p>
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
                            <td style={{padding: '8px 12px'}}><code>filters</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>Number of kernels that will be initialized for the layer.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>strides</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>Defines the number of pixels a kernel (filter) moves across an input image, both horizontally and vertically, during a convolution scan.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>kernel_size</code></td>
                            <td style={{padding: '8px 12px'}}><code>Array</code></td>
                            <td style={{padding: '8px 12px'}}>Set the kernel size.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>activation_function</code></td>
                            <td style={{padding: '8px 12px'}}><code>string</code></td>
                            <td style={{padding: '8px 12px'}}>Activation function to use in the layer.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>padding</code></td>
                            <td style={{padding: '8px 12px'}}><code>string</code></td>
                            <td style={{padding: '8px 12px'}}>Set padding for this layer. Available paddings: <b>same</b> or <b>valid</b>.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>useBias</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>when set to <code>false</code>, the layer will not use bias and will skip bias initialization. Default value is <code>true</code>. </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.convolutionalLayer(2, 1, [3, 3], 'relu', 'valid')
`}
                </code>
            </pre>

            <p className="function_name" id ="embedding-layer"><b><code>embeddingLayer(vocabSize: number, embeddingDim: number, maxSequenceLength: number)</code></b></p>
            <p>
                Creates an embedding layer for token encoding. This layer can be added without the need of adding <code>inputShape()</code> before it. Internally, it initializes
                a large matrix lookup table where each row will correspond to a token ID.
            </p>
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
                            <td style={{padding: '8px 12px'}}><code>vocabSize</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>The size of the vocabulary.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>embeddingDim</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>The size of the dense vector used to represent each token.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>maxSequenceLength</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>The length of the encoded token containing token IDs.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.embeddingLayer(vocabSize = 5000, embeddingDim = 10, maxSequenceLength = 10)
`}
                </code>
            </pre>

            <p className="function_name" id = "max-pool"><b><code>maxPooling(poolSize: number[], strides: number, padding: string)</code></b></p>
            <p>Adds a max pooling layer.</p>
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
                        <td style={{padding: '8px 12px'}}><code>poolSize</code></td>
                        <td style={{padding: '8px 12px'}}><code>Array</code></td>
                        <td style={{padding: '8px 12px'}}>Determines the pool size window.</td>
                    </tr>
                    <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                        <td style={{padding: '8px 12px'}}><code>strides</code></td>
                        <td style={{padding: '8px 12px'}}><code>number</code></td>
                        <td style={{padding: '8px 12px'}}>Defines the number of pixels a sliding window moves across an input image, both horizontally and vertically, during a convolution scan.</td>
                    </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                        <td style={{padding: '8px 12px'}}><code>padding</code></td>
                        <td style={{padding: '8px 12px'}}><code>string</code></td>
                        <td style={{padding: '8px 12px'}}>Set padding for this layer. Available paddings: <b>same</b> or <b>valid</b>.</td>
                    </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.maxPooling([2, 2], 2, "valid")
`}
                </code>
            </pre>

            <p className="function_name" id = "recurrent-cell"><b><code>recurrentCell(units: number, activation_function: string, return_sequence: boolean, useBias: boolean)</code></b></p>
            <p><code>recurrentCell</code> is the fundamental building block of a Recurrent Neural Network (RNN) designed to process sequential data. It maintains an internal "memory" by taking its output from the previous time step and feeding it back into itself alongside the new input. It adds a vanilla recurrent layer.</p>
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
                            <td style={{padding: '8px 12px'}}><code>units</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>The number of hidden units (neurons) in the layer. It dictates the dimensionality of the layer's output space and its internal memory state.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>activation_function</code></td>
                            <td style={{padding: '8px 12px'}}><code>string</code></td>
                            <td style={{padding: '8px 12px'}}>The activation function applied to the internal hidden state. Default value is <code>tanh</code>.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>return_sequence</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>Default value is <code>false</code>. If <code>false</code>, outputs only the final hidden state vector at the very last time step. If set to <code>true</code>, outputs the hidden state vector for every single time step in the sequence. Must be set to <code>true</code> if another RNN layer follows.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>useBias</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>when set to <code>false</code>, the layer will not use bias and will skip bias initialization. Default value is <code>true</code>. </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.recurrentCell(15, 'tanh', true)
`}
                </code>
            </pre>

            <p className="function_name" id = "transpose-conv"><b><code>transConvLayer(filters: number, strides: number, kernel_size: number[], activation_function: String,  padding: String, useBias: boolean)</code></b></p>
            <p>The <code>transConv</code> (or transpose convolution) is a specialized convolutional layer that upsamples incoming tensor map, which does the opposite of the normal convolution.</p>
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
                            <td style={{padding: '8px 12px'}}><code>filters</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>the number of filters for this convolutional layer. Produces the same number of output features.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>strides</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>It determines how much the filter overlaps with the input as it slides across.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>kernel_size</code></td>
                            <td style={{padding: '8px 12px'}}><code>number[]</code></td>
                            <td style={{padding: '8px 12px'}}>the size of the kernel (or filter) that will slide and extracts input features.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>activation_function</code></td>
                            <td style={{padding: '8px 12px'}}><code>string</code></td>
                            <td style={{padding: '8px 12px'}}>the activation function to be use for this layer.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>padding</code></td>
                            <td style={{padding: '8px 12px'}}><code>string</code></td>
                            <td style={{padding: '8px 12px'}}>adds N amount of padding on all sides. Default is `same`.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                        <td style={{padding: '8px 12px'}}><code>useBias</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>when set to <code>false</code>, the layer will not use bias and will skip bias initialization. Default value is <code>true</code>. </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.transConvLayer(6, 3, [3, 3], 'relu', 'same', false)
`}
                </code>
            </pre>

            <p className="function_name" id ="reshape"><b><code>reshape(targeShape: number[])</code></b></p>
            <p>The <code>reshape</code> changes the dimensions (shape) of the data passing through it without changing the data values. This acts as the `connector` to bridge data from different layers (e.g: from connected layer to convolutional layer).</p>
            <p>Note also that whatever shape you set will determine how the next layer interprets the incoming data. For flat data, usually the shape is <code>[1, 1, size]</code>. For spatial is <code>[h, w, d]</code>. And for sequential it's <code>[1, 1, featureSize/embedDim, seqLen]</code></p>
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
                            <td style={{padding: '8px 12px'}}><code>targetShape</code></td>
                            <td style={{padding: '8px 12px'}}><code>number[]</code></td>
                            <td style={{padding: '8px 12px'}}>specify the target shape for the data to be reshape. Default is <code>[28, 28, 3]</code></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.reshape([28, 28, 1])
layer.reshape([1, 1, 784])
layer.reshape([1, 1, 784, 12])
`}
                </code>
            </pre>

            <p className="function_name" id = "simple-attention"><b><code>simpleAttention(useCausalMasking: boolean, useBias: boolean)</code></b></p>
            <p>The <code>simpleAttention</code> is the implementation of an attention layer in its simpliest and basic form. This layer creates a single-head Scaled Dot-Product Self-Attention layer inspired/based on the attention mechanism introduced by <a style = {{color: "orangered", cursor:'pointer'}} href="https://arxiv.org/abs/1706.03762">Vaswani et al. (2017).</a></p>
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
                            <td style={{padding: '8px 12px'}}><code>useCausalMasking</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>A boolean indicating whether to apply a causal mask to prevent tokens from attending to future tokens . Default is <code>false</code></td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>useBias</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>Dictates whether linear projections for Q, K, and V initialize and apply additive bias parameters. Default is <code>true</code></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.simpleAttention()
`}
                </code>
            </pre>

            <p className="function_name" id = "multi-head-attention"><b><code>multiHeadAttention(numHeads: number, useCausalMasking: boolean, useBias: boolean)</code></b></p>
            <p>The <code>multiHeadAttention</code> is the advance and improved variant of the existing <code>simpleAttention</code>. It splits Query, Key, and Value projections into multiple independent attention heads.</p>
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
                            <td style={{padding: '8px 12px'}}><code>numHeads</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>Total number of attention heads. Default is <code>8</code>.</td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>useCausalMasking</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>A boolean indicating whether to apply a causal mask to prevent tokens from attending to future tokens . Default is <code>false</code></td>
                        </tr>
                        <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                            <td style={{padding: '8px 12px'}}><code>useBias</code></td>
                            <td style={{padding: '8px 12px'}}><code>boolean</code></td>
                            <td style={{padding: '8px 12px'}}>Dictates whether linear projections for Q, K, and V initialize and apply additive bias parameters. Default is <code>true</code></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.multiHeadAttention(5, true)
`}
                </code>
            </pre>

            <p className="function_name" id = "layer-norm"><b><code>layerNorm(epsilon: number)</code></b></p>
            <p>Normalizes the activations of the previous layer for each individual sample independently.</p>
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
                            <td style={{padding: '8px 12px'}}><code>epsilon</code></td>
                            <td style={{padding: '8px 12px'}}><code>number</code></td>
                            <td style={{padding: '8px 12px'}}>Small epsilon constant to prevent division by zero. Default is 1e-5</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
layer.layerNorm(1e-5)
`}
                </code>
            </pre>

            <p className="function_name" id = "residual-start"><b><code>residualStart()</code></b></p>
            <p>The <code>residualStart</code> allows you to start the residual connection. It will cache the input to be use by the <code>residualEnd</code>.</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
model.sequentialBuild([
    ...
    layer.connectedLayer(28),
    layer.residualStart(), // cache the incoming input whose size is 28
    layer.connectedLayer(58),
    layer.connectedLayer(28),
    layer.residualEnd(),
    ...
]);
`}
                </code>
            </pre>

            <p className="function_name" id = "residual-end"><b><code>residualEnd()</code></b></p>
            <p>The <code>residualEnd</code> marks the end of the residual connection. It will add the cached input set by the <code>residualStart</code> with the output projected by earlier layers. Error will occur if the residual connection hasn't been started yet.</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
model.sequentialBuild([
    ...
    layer.connectedLayer(28),
    layer.residualStart(),
    layer.connectedLayer(58),
    layer.connectedLayer(28), // the output size before residual end must be the same size of what the residualStart cached
    layer.residualEnd(), // performs the element-wise addition with the cached input and the output of the previous layer
    ...
]);
`}
                </code>
            </pre>
        </div>
    );
}