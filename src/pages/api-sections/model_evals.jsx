

export const ModelEvalFunc = () => {
    return (
        <div id = "model-evaluation" className="content-box">
            <h1 className="orange-accent-underline">Model evaluation functions</h1>
            <p>
                Model evaluation is essential in machine learning because it assesses a model's accuracy, dependability, and ability to generalize to novel, unseen data. 
                It stops the use of ineffective models by identifying overfitting, underfitting, and biases. Thorough assessment guarantees safety, confidence, and 
                alignment with business needs prior to execution.
            </p>
                        
            <p>Neurex has out-of-the-box functions to evaluate your model's performance, regardless if it's trained to classify data or for regression tasks.</p>

            <p>You can use <code>ClassificationMetrics()</code> to evaluate models that are trained for classification task. This access model's accuracy in classifying new and unseen data.</p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { ClassificationMetrics, Neurex } = require('neurex');

(async () => {

    const nrx = new Neurex();

    nrx.loadSavedModel('model.nrx');
    const predictions = nrx.predict(X_test);

    ClassificationMetrics(predictions, Y_tests, 'categorical', ["class1", "class2"]);

})(); 
`}  
                </code>
            </pre>
            <p>Note that on the third parameter, it will depend on the output shape of the model and the inferencing tasks it is trained on.</p>

            <p>If your model is trained for regression task, you can use <code>RegressionMetrics()</code></p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { RegressionMetrics, Neurex } = require('neurex');

(async () => {

    const nrx = new Neurex();

    nrx.loadSavedModel('model.nrx');
    const predictions = nrx.predict(X_test);

    RegressionMetrics(predictions, Y_test);

})(); 
`}  
                </code>
            </pre>
        </div>
    );
}