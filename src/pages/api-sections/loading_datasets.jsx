

export const LoadingDatasets = () => {
    return (
        <div id = "loading-datasets" className="content-box">
            <h1 className="orange-accent-underline">Loading datasets</h1>
            <p>This section will show comprehensive guide on how to load you dataset for training the functions like <code>load_images_from_directory()</code> and <code>CsvDatahandler()</code></p>

            <p>The image below shows the project directory where our dataset folder that contains images and a CSV file to be loaded later.</p>
            <img src = "/sample_root_project.png"></img>

            <p>Here we have 2 datasets, one is the MNIST handwritten digits datasets and the other is a CSV file of an iris-datasets.</p>

            <p>To load the images, we simply use the <code>load_images_from_directory()</code> like so:</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { load_images_from_directory } = require('neurex');

(async () => {

    const { datasets, targetY, labels, classes } = await load_images_from_directory(
        "mnist-digits", 
        [28, 28], 
        'grayscale',
        "categorical", 
        50
    ); 

})(); 
`}
                </code>
            </pre>

            <p>The function will return an object containing the datasets, targetY, labels, and classes. To access one if the preprocessed data, simply log them and access their value by indexing.</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { load_images_from_directory } = require('neurex');

(async () => {

    const { datasets, targetY, labels, classes } = await load_images_from_directory(
        "mnist-digits", 
        [28, 28], 
        'grayscale',
        "categorical", 
        50
    ); 

    console.log(datasets[0]); // log the first preprocessed image.
    console.log(labels);
    console.log(classes);

})(); 
`}
                </code>
            </pre>
            <p>That's it! You can now proceed on formatting the labels using <code>IntegerLabeling()</code>, <code>OneHotEncoded()</code> or <code>BinaryLabeling()</code> and proceed for dataset splitting before training. The returned dataset doens't need for another normalization step because during image loading, the values are already normalized inside the function before returning the output.</p>
            <p>To load a CSV file dataset, we simply use the <code>CsvDatahandler()</code> and create an instance of it. Then load the CSV file, use <code>read_csv()</code></p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { CsvDatahandler } = require('neurex');

(() => {

    const csv = new CsvDatahandler();
    const dataset = csv.read_csv("iris-dataset.csv");
})(); 
`}
                </code>
            </pre>

            <p>And that's it! You can now proceed for further processing (like normalization, formatting, or dropping data) before training just like the example below:</p>

            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { CsvDatahandler } = require('neurex');

(() => {

    const csv = new CsvDatahandler();
    const dataset = csv.read_csv("iris-dataset.csv");
    const extract_column = csv.extractColumn('iris', dataset);
    const features = csv.normalize('MinMax',csv.rowsToInt(dataset));

})(); 
`}  
                </code>
            </pre>
        </div>
    );
}