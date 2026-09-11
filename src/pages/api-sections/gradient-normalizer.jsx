

export const GradientNorms = () => {
    return (
        <>
            <div className="content-box">
                <h1 className="orange-accent-underline">Gradient Normalizers</h1>
                <p>
                    Gradient normalizers scale or standardize gradient vectors during optimization to stabilize training, prevent extreme updates, and speed up convergence in machine learning.
                    All gradient normalizers are under the <code>gradientNormalizers</code> namespace. They are use in the <code>configure()</code> option <b><code>gradient_normalizers</code></b> which accepts an array of gradient normalizer plugins.
                </p>

                <div id = "clip-gradient">
                    <p className="function_name"><b><code>clipGradient(clip_norm_value_threshold: number)</code></b></p>
                    <p>is a training technique that caps the magnitude of gradients during backpropagation to prevent exploding gradients and stabilize deep learning models.</p>
                    <p>Parameters:</p>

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
                                    <td style={{padding:'8px 12px'}}><code>clip_norm_value_threshold</code></td>
                                    <td style={{padding:'8px 12px'}}><code>Number</code></td>
                                    <td style={{padding:'8px 12px'}}>
                                        A clip norm value is a maximum threshold limit used in machine learning to prevent exploding gradients by scaling down oversized gradient vectors. Default value is <code>5.0</code>.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <pre>
                        <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, gradientNormalizers } = require('neurex');

(async () => {

    const nrx = new Neurex();

    nrx.configure({
        gradient_normalizers: [
            gradientNormalizers.clipGradient()
        ]
    });

})(); 
`}  
                        </code>
                    </pre>
                </div>
            </div>
        </>
    );
}