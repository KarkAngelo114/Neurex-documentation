

export const ClassesAndNamespaces = () => {
    return (
        <>
            <br/>
            <div id = "classes-and-namespaces">
                <h1 className="orange-accent-underline">Classes and Namespaces</h1>
                <p>This the list of classes and namespaces provided by the module.</p>
                <h2>Classes</h2>
                <div style={{overflowX:'auto'}}>
                    <table className="api-param-table">
                        <thead>
                            <tr style={{borderBottom:'2px solid #e0e0e0', textAlign:'left'}}>
                                <th style={{padding:'8px 12px'}}>Name</th>
                                <th style={{padding:'8px 12px'}}>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                                <td style={{padding:'8px 12px'}}><code>Neurex</code></td>
                                <td style={{padding:'8px 12px'}}>
                                   The core of NeurexJS is a stateful computational-graph engine: it constructs layer pipelines, propagates tensor shapes, manages parameters and gradients, orchestrates forward/backward execution and optimization, and persists the resulting model as a self-contained artifact.
                                </td>
                            </tr>
                            <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                                <td style={{padding:'8px 12px'}}><code>Layers</code></td>
                                <td style={{padding:'8px 12px'}}>
                                   Layers is a declarative layer-construction interface that turns user-friendly layer definitions into standardized layer objects containing the operations Neurex’s training/inference engine needs.
                                </td>
                            </tr>
                            <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                                <td style={{padding:'8px 12px'}}><code>CsvDataHandler</code></td>
                                <td style={{padding:'8px 12px'}}>
                                   CsvDataHandler is a dataset preprocessing utility responsible for loading, transforming, manipulating, normalizing, displaying, and exporting tabular CSV data for use within NeurexJS machine-learning workflows.
                                </td>
                            </tr>
                            <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                                <td style={{padding:'8px 12px'}}><code>MinMaxScaler</code></td>
                                <td style={{padding:'8px 12px'}}>
                                   MinMaxScaler is a stateful feature-scaling component that learns per-feature minimum and maximum values from training data and uses them to normalize and denormalize numerical datasets.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2>Namespaces</h2>
                 <div style={{overflowX:'auto'}}>
                <table className="api-param-table">
                    <thead>
                        <tr style={{borderBottom:'2px solid #e0e0e0', textAlign:'left'}}>
                            <th style={{padding:'8px 12px'}}>Name</th>
                            <th style={{padding:'8px 12px'}}>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>templates</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Contains curated lists of predefined model architecture
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>gradientNormalizers</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Contains gradient normalizer functions
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>optimizers</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Contains built-in optimizers
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>schedulers</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Contains built-in learning rate schedulers
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>metrics</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Contains built-in model evaluator modules
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>preprocessors</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Contains utility modules used for preprocessing and preparing data for training
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>math</code></td>
                            <td style={{padding:'8px 12px'}}>
                                These are exposed math functions that Neurex uses.
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>datasets</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Provides ready to use datasets for training
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>tensors</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Tensor manipulation function
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>backend</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Global shared state setter
                            </td>
                        </tr>
                        <tr style={{borderBottom:'1px solid #e0e0e0'}}>
                            <td style={{padding:'8px 12px'}}><code>devices</code></td>
                            <td style={{padding:'8px 12px'}}>
                                Device look up for detecting available compute device
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            </div>
        </>
    );
}