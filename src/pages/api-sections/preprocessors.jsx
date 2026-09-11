export const PreprocessorAPIs = () => {
    return (
        <>
            <h1 className="orange-accent-underline">Preprocessing</h1>
            <p>Preprocessing modules are exposed APIs that allows you to perform preprocessing data. These modules are under the <code>preprocesors</code> namespace.</p><br/>

            <div id="load_images_from_directory">
                <h2><code>load_images_from_directory(target_dir: string, resize: Array, pixelFormat: string, label_mode: string, limit_per_class: number)</code></h2>
                <p>
                    This function allows you to load image datasets for training easily.
                    Once your dataset is loaded, it will return an array of tensors representing color channels of an image being processed, labels that correspond to the image and classes.
                    The folder names inside the target directory will represent as class names that the image inside that folder belongs to.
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
                                <td style={{padding: '8px 12px'}}><code>target_dir</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>The target directory.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>resize</code></td>
                                <td style={{padding: '8px 12px'}}><code>Array</code></td>
                                <td style={{padding: '8px 12px'}}>An array containing the values for resizing <code>[H, W]</code>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>pixelFormat</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}><code>grayscale</code>, <code>rgb</code>, or <code>rgba</code>. "grayscale" — 1 channel, "rgb" — 3 channels, "rgba" — 4 channels.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>label_mode</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>Specifies how the target labels are encoded and shaped. It lets you match your label format directly to your loss function. Mode: <b>binary</b>, <b>categorical</b>, or <b>sparse</b>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>limit_per_class</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>Limit the number of items per class. Default is <code>0</code>.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

const { datasets, targetY, labels, classes } = await preprocessors.load_images_from_directory(
    "mnist-digits",
    [28, 28],
    'categorical',
    "binary",
    50
);
`}
                    </code>
                </pre>
            </div>

            <div id="load_single_image">
                <h2><code>load_single_image(file_path: string, resize: Array, pixelFormat: string, showLog: Boolean)</code></h2>
                <p>This function allows you to load a single image by specifying its path.</p>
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
                                <td style={{padding: '8px 12px'}}><code>file_path</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>Points to the directory of the image.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>resize</code></td>
                                <td style={{padding: '8px 12px'}}><code>Array</code></td>
                                <td style={{padding: '8px 12px'}}>Resize the image to <code>[h, w]</code>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>pixelFormat</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}><code>grayscale</code>, <code>rgb</code>, or <code>rgba</code>. "grayscale" — 1 channel, "rgb" — 3 channels, "rgba" — 4 channels.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>showLog</code></td>
                                <td style={{padding: '8px 12px'}}><code>Boolean</code></td>
                                <td style={{padding: '8px 12px'}}>when set to <code>true</code>, it will show the output logs after an image is loaded. Default value is <code>false</code></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

const { datasets } = await preprocessors.load_single_image('uploads/image.jpg', [100, 100], 'rgb', true);
`}
                    </code>
                </pre>
            </div>

            <div id="load_multiple_images">
                <h2><code>load_multiple_images(file_path: string, resize: Array, pixelFormat: string)</code></h2>
                <p>This function allows you to load multiple images at once by specifying the folder that contains images.</p>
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
                                <td style={{padding: '8px 12px'}}><code>file_path</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>Points to the directory containing the images.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>resize</code></td>
                                <td style={{padding: '8px 12px'}}><code>Array</code></td>
                                <td style={{padding: '8px 12px'}}>Resize the images to <code>[h, w]</code>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>pixelFormat</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}><code>grayscale</code>, <code>rgb</code>, or <code>rgba</code>. "grayscale" — 1 channel, "rgb" — 3 channels, "rgba" — 4 channels.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

const { datasets, paths } = await preprocessors.load_multiple_images('uploads/', [28, 28], "grayscale");
`}
                    </code>
                </pre>
            </div>

            <div id="split_dataset">
                <h2><code>split_dataset(X: any[][], Y: any[][], split_ratio: number)</code></h2>
                <p>Splits a dataset into training and testing sets.</p>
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
                                <td style={{padding: '8px 12px'}}><code>X</code></td>
                                <td style={{padding: '8px 12px'}}><code>any[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Array of features (input data).</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>Y</code></td>
                                <td style={{padding: '8px 12px'}}><code>any[][]</code></td>
                                <td style={{padding: '8px 12px'}}>Array of labels (target data).</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>split_ratio</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>The ratio for the test set (e.g., <code>0.2</code> for 20%).</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

const { X_train, Y_train, X_test, Y_test } = await preprocessors.split_dataset(datasets, labels, 0.2);
`}
                    </code>
                </pre>
            </div>

            <div id="onehotencoded">
                <h2><code>OneHotEncoded(data: any[][])</code></h2>
                <p>Converts a column of categorical labels into one-hot encoded vectors.</p>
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
                                <td style={{padding: '8px 12px'}}>An array where each inner array represents a row and contains a single categorical label.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

// [["cat"],["dog"], ["bird"], ["dog"]]
const formatted_labels = await preprocessors.OneHotEncoded(labels);

console.log(formatted_labels);
// [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 1, 0]]
`}
                    </code>
                </pre>
            </div>

            <div id="integerlabeling">
                <h2><code>IntegerLabeling(data: any[][])</code></h2>
                <p>Converts labels that cannot be converted to integer labels (example: words). If your labels are already integer-labeled (ex: 0, 1, 2, 3, ...), no need to use this function.</p>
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
                                <td style={{padding: '8px 12px'}}>An array where each inner array represents a row and contains a single categorical label.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

// [["cat"],["dog"], ["bird"], ["dog"]]
const formatted_labels = await preprocessors.IntegerLabeling(labels);

console.log(formatted_labels);
// [[1],[2],[3],[2]]
`}
                    </code>
                </pre>
            </div>

            <div id="binarylabeling">
                <h2><code>BinaryLabeling(data: any[][])</code></h2>
                <p>Converts labels that cannot be converted to binary labels (example: words). If your labels are already 0s and 1s, no need to use this function.</p>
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
                                <td style={{padding: '8px 12px'}}>An array where each inner array represents a row and contains a single categorical label.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

// [["good"],["bad"], ["bad"], ["good"]]
const formatted_labels = await preprocessors.BinaryLabeling(labels);

console.log(formatted_labels);
// [[1],[0],[0],[1]]
`}
                    </code>
                </pre>
            </div>

            <div id="buildVocab">
                <h2><code>buildVocab(corpus: string)</code></h2>
                <p>Allows you to tokenize an entire corpus into tokens of words, symbols, numbers and removing duplicated words. It returns an array of tokenized words.</p>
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
                                <td style={{padding: '8px 12px'}}><code>corpus</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>A sentence or an entire corpus.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

const path_to_file = path.join(__dirname, "..","dataset","corpus.txt");
let corpus = await fs.readFile(path_to_file, 'utf-8');

const vocab = preprocessors.buildVocab(corpus);

console.log(vocab); // ["the", "cat", "cute", "orange", ...]
`}
                    </code>
                </pre>
            </div>

            <div id="buildWord2Id">
                <h2><code>buildWord2Id(vocab: String[])</code></h2>
                <p>This function assigns unique token IDs to tokenized words. These token IDs will be used to <code>Encode</code> input tokenized words.</p>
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
                                <td style={{padding: '8px 12px'}}><code>vocab</code></td>
                                <td style={{padding: '8px 12px'}}><code>Array</code></td>
                                <td style={{padding: '8px 12px'}}>An array of tokenized words.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

const path_to_file = path.join(__dirname, "..","dataset","corpus.txt");
let corpus = await fs.readFile(path_to_file, 'utf-8');

const vocab = preprocessors.buildVocab(corpus);
const word2id_output = preprocessors.buildWord2Id(vocab);

console.log(word2id_output);

/**
   {
        "<PAD>":0,
        "<UNK>":1
        the:2,
        cat:3,
        cute:4,
        orange:5,
        ...
   }
*/
`}
                    </code>
                </pre>
            </div>

            <div id="Encode">
                <h2><code>Encode(sentence: string, buildWord2Id_output: Object, max_length: number)</code></h2>
                <p>
                    This function tokenizes a sentence and assigns token IDs, returning an array of token IDs. It uses the output of <code>buildWord2Id()</code> to map tokenized words to their corresponding
                    token IDs. The function returns a vector of token IDs which will be used by the <b>Embedding Layer</b> later on. You can control the token length by passing a <code>max_length</code> value.
                    This parameter controls the length if it needs to pad the tokenized input or truncate it to match the provided max length.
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
                                <td style={{padding: '8px 12px'}}><code>sentence</code></td>
                                <td style={{padding: '8px 12px'}}><code>string</code></td>
                                <td style={{padding: '8px 12px'}}>Input sentence or prompt.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>buildWord2Id_output</code></td>
                                <td style={{padding: '8px 12px'}}><code>Object</code></td>
                                <td style={{padding: '8px 12px'}}>The output after calling <code>buildWord2Id()</code>. This key-value object is used to encode the input sentence and assign corresponding token IDs based on the words in <code>buildWord2Id_output</code>.</td>
                            </tr>
                            <tr style={{borderBottom: '1px solid #e0e0e0'}}>
                                <td style={{padding: '8px 12px'}}><code>max_length</code></td>
                                <td style={{padding: '8px 12px'}}><code>number</code></td>
                                <td style={{padding: '8px 12px'}}>The length of the encoded token containing token IDs.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { preprocessors } = require('neurex');

const path_to_file = path.join(__dirname, "..","dataset","corpus.txt");
let corpus = await fs.readFile(path_to_file, 'utf-8');

const vocab = preprocessors.buildVocab(corpus);
const word2id_output = preprocessors.buildWord2Id(vocab);

/**
   {
        "<PAD>":0,
        "<UNK>":1
        the:2,
        cat:3,
        cute:4,
        orange:5,
        ...
   }
*/

const input = [preprocessors.Encode("The cute orange cat is cute", word2id_output, 10)];

console.log(input);

/**
[
    [2, 4, 3, 1, 4, 0, 0, 0, 0, 0] <- we pad it with remaining five 0s because the max length value is 10.
]

Notice that there is 1 in the token array because the word "is" is not present in the vocab.
So it is assigned to token ID 1 which corresponds to "<UNK>"
*/
`}
                    </code>
                </pre>
            </div>
        </>
    );
}