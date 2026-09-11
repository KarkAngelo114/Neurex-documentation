import { Annotator } from "./annotator";


export const Annotation = () => {
    return (
        <>
            <Annotator/>
            <div id = "annotation" className="content-box">
                <h1 className="orange-accent-underline">Semi-automating annotation with <code>Annotator</code></h1>
                <p>Within <code>Neurex</code>, you can automate manual data annotation using <code>Annotator</code>. Using this module, you can annotate images to their respective class and tabular data to assign labels on them.</p>
                <p>The examples below shows the basic usage of the module in annotating images. To get started, simply import the class and create an instance of it.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
    {`
    const { Annotator } = require('neurex');

    const annotator = new Annotator();
    `}  
                    </code>
                </pre>

                <p>You would need to configure it first using <code>configure()</code>.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
    {`
    const { Annotator } = require('neurex');

    const annotator = new Annotator();
    annotator.configure({
        model_path: 'model.nrx',
        target_directory_path: 'uploads',
        classes: ["class1", "class2", "class3"]
    });
    `}  
                    </code>
                </pre>

                <p>After configuring, you need to initialize it by calling <code>init()</code> as this will initiate the internal instance.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
    {`
    const { Annotator } = require('neurex');

    const annotator = new Annotator();

    annotator.configure({
        model_path: 'model.nrx',
        target_directory_path: 'uploads',
        classes: ["class1", "class2", "class3"]
    });

    annotator.init();
    `}  
                    </code>
                </pre>

                <p>Then you can use imageClassifier() method. This will initiatlize internal variables, loading the model and preparing the images</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
    {`
    const { Annotator } = require('neurex');

    const annotator = new Annotator();
    annotator.configure({
        model_path: 'model.nrx',
        target_directory_path: 'uploads',
        classes: ["class1", "class2", "class3"]
    });

    annotator.init();
    (async () => {

        await annotator.imageClassifier()

    })();
    `}  
                    </code>
                </pre>
                            
                <p>To start annotation, call <code>image_classify()</code>. This will start the annotation process.</p>
                <pre>
                    <code className="language-js" style={{backgroundColor: '#000000'}}>
    {`
    const { Annotator } = require('neurex');

    const annotator = new Annotator();
    annotator.configure({
        model_path: 'model.nrx',
        target_directory_path: 'uploads',
        classes: ["class1", "class2", "class3"]
    });

    annotator.init();
    (async () => {

        await annotator.imageClassifier();
        await annotator.image_classify();
    })();
    `}  
                    </code>
                </pre>
                <p>
                    The will annotate the images and assigned them on their respective classes by placing them on a folder that represents the class.
                    WHen annotating images, the results are inside the generated <code>annotator_dumps</code> folder where you can see that there are also folders that represents classes
                    and each subfolders contains the images where the <code>image_classify()</code> placed them based on predictions.
                    </p>
            </div>
        </>
    );
}