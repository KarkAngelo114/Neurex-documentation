export const DataHandlingAPIS = () => {
    return (
        <>
            <div id="csvdatahandler">
                <h1 className="orange-accent-underline">Data Handling</h1>
                <h2><code>CsvDataHandler</code></h2>
                <p>This class is useful for loading CSV datasets that your model can be trained on. Consists a collection of methods for loading, formatting, and preparing data for training.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const csv = new CsvDataHandler();
`}
                    </code>
                </pre>
                <p>Within this class, there are methods you can use such as:</p>

                <p className="function_name"><b><code>read_csv(filename: string)</code></b></p>
                <p>Opens and reads the provided CSV file and maps its contents into an array of arrays. The first row is treated as column names and stored separately</p>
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
csv.read_csv("my-dataset.csv");
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>tabularize(data: any[][])</code></b></p>
                <p>Displays the provided data in a tabular format, including column names.</p>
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
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>any[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Extracted data after loading the datasets.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
csv.tabularize(data);
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>rowsToInt(data: any[][])</code></b></p>
                <p>Converts all elements in every row of the provided data array to numerical values. Ensure that all elements are numeric, otherwise, they will result in <code>NaN</code>.</p>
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
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>any[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Extracted data after loading the datasets.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
csv.rowsToInt(data);
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>getRowElements(setRange: number, data: any[][])</code></b></p>
                <p>Selects a range of elements from each row of the provided array. Note that this will alter the structure of your dataset.</p>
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
                                <td style={{padding: '8px 12px'}}><code>setRange</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>The number of elements to select from the beginning of each row.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>any[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Extracted data after loading/formatting the datasets.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
csv.getRowElements(5, data);
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>removeColumns(fields: String[], data: any[][])</code></b></p>
                <p>Removes specified columns from the dataset and updates the column names. Note that this will alter the structure of the dataset.</p>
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
                                <td style={{padding: '8px 12px'}}><code>fields</code></td>
                                <td style={{padding: '8px 12px'}}><code>String[]</code></td>
                                <td style={{padding: '8px 12px'}}>An array of column names to remove.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>any[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Extracted data after loading/formatting the datasets.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
csv.removeColumns(["column_1","column_2", "column_3"], data);
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>extractColumn(columnName: string, data: any[][])</code></b></p>
                <p>Extracts an entire column. This also alters the structure of the dataset.</p>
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
                                <td style={{padding: '8px 12px'}}><code>columnName</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>The name of the column to extract.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>any[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Extracted data after loading/formatting the datasets.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
csv.extractColumn("column_1", data);
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>normalize(method: string, data: Number[][])</code></b></p>
                <p>Normalizes the provided data using the specified method.</p>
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
                                <td style={{padding: '8px 12px'}}><code>method</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>The normalization method to use. Available normalization method: <b>MinMax</b>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Extracted data after loading/formatting the datasets.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
csv.normalize("MinMax", data);
`}
                    </code>
                </pre>
            </div>

            <div id="minmaxscaler">
                <h2><code>MinMaxScaler</code></h2>
                <p>Scales input features (array of arrays) to [0, 1] based on feature-wise min/max. This is used for normalizing data before feeding to your model. Requires fitting on training data first.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const scaler = new MinMaxScaler();
`}
                    </code>
                </pre>
                <p>Within this class, there are methods you can use such as:</p>

                <p className="function_name"><b><code>fit(data: Number[][])</code></b></p>
                <p>Calculates min and max for each feature from the input data.</p>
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
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>An array containing rows of your features.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
scaler.fit(X_train);
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>transform(data: Number[][])</code></b></p>
                <p>Transforms the input data using the fitted min and max values.</p>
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
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>An array containing rows of your features.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
scaler.transform(X_train);
`}
                    </code>
                </pre>

                <p className="function_name"><b><code>inverseTransform(data: Number[][])</code></b></p>
                <p>Inverse transforms the normalized data back to original scale (requires fitting again).</p>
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
                                <td style={{padding: '8px 12px'}}><code>data</code></td>
                                <td style={{padding: '8px 12px'}}><code>Number[][]</code></td>
                                <td style={{padding: '8px 12px'}}>An array containing rows of your features.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
scaler.inverseTransform(X_train);
`}
                    </code>
                </pre>
            </div>
        </>
    );
}