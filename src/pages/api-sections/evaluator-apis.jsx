export const EvaluatorAPIs = () => {
    return (
        <>
            <h1 className="orange-accent-underline">Evaluation Metrics</h1>
            <p>Model evaluation metrics are quantitative measures used to assess how well a machine learning model performs and generalizes to new data. Evaluation modules are under ther <code>metrics</code> namespace.</p>
            <br/>
            <div id="regressionmetrics" className="sub-sections">    
                <h2><code>RegressionMetrics(predictions: Number[][], actuals: Number[][])</code></h2>
                <p>Computes evaluation metrics for regression tasks given test features and labels.</p>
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
                                <td style={{padding: '8px 12px'}}><code>predictions</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>The predicted values from the model.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>actuals</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>The true target values for the test set.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { metrics } = require('neurex');

metrics.RegressionMetrics(preds, labels);
`}
                    </code>
                </pre>
            </div>

            <div id="classificationmetrics" className="sub-sections">
                <h2><code>ClassificationMetrics(predictions: Number[][], actuals: Number[][], classificationType: string, labels?: Array)</code></h2>
                <p>Computes evaluation metrics for classification tasks given test features and labels.</p>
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
                                <td style={{padding: '8px 12px'}}><code>predictions</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>The predicted values from the model.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>actuals</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>The true target values for the test set.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>classificationType</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}><code>binary</code>, <code>categorical</code>, or <code>sparse_categorical</code>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>labels</code></td>
                                <td style={{padding: '8px 12px'}}><code>Array</code></td>
                                <td style={{padding: '8px 12px'}}>(Optional) Add labels that represent a class.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { metrics } = require('neurex');

const classes = ["class_1", "class_2"];
metrics.ClassificationMetrics(preds, labels, "binary", classes);
`}
                    </code>
                </pre>
            </div>
        </>
    );
}