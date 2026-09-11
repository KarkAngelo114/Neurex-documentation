

export const VisualizerPlugins = () => {
    return (
        <section id = "visualizer-plugins" className="content-box">
            <h1 className="orange-accent-underline">Visualizer Plugins</h1>
            <p>Visualizer plugins are pluggable real-time monitoring tools designed to observe and display neural network training metrics during model execution.</p>
            <p>There are built-in visualizers in neurex so that you can use them directly during training.</p>

            <p className="function_name"><b><code>lossVisualizers()</code></b></p>
            <p>This visualizer allows you to monitor loss curve throughout epoch training. It visualizes how loss curve rise/fall each epoch in a moving graph.</p>
            <img src = "https://res.cloudinary.com/ddgfmkjjm/image/upload/v1785989320/Screenshot_2026-08-06_115828_tjt5zi.png" className="demo-image"></img>

            <p className="function_name"><b><code>lossLandscapeVisualizer()</code></b></p>
            <p>A loss landscape visualizer maps the high-dimensional parameter space of a neural network into 2D or 3D surfaces. This tool helps users see local minima, sharp cliffs, and flat valleys to understand how machine learning models train and generalize.</p>
            <img className="demo-image" src="https://res.cloudinary.com/ddgfmkjjm/image/upload/v1785989320/Screenshot_2026-08-06_115739_fcrzv4.png"></img>

            <p className="function_name"><b><code>modelVisualizer()</code></b></p>
            <p>A model visualizer is a tool used to inspect, graph, and understand neural network architectures. This visualize your model in a 3D space, literally construct your model where in you can rotate, inspect, and move around your model.</p>
            <img className="demo-image" src="https://res.cloudinary.com/ddgfmkjjm/image/upload/v1787725595/Screenshot_2026-08-06_115813_ksqvw9.png"></img>

            <h2>Usage</h2>
            <p>You can directly use these built-in plugins by setting them in the <code>configure()</code></p>
            <pre>
                <code className="language-js" style={{backgroundColor: '#000000'}}>
{`
const { Neurex, Layers, lossVisualizer, modelVisualizer, lossLandscapeVisualizer } = require('neurex');

(async () => {
    const nrx = new Neurex();
    const layer = new Layers();
    
    nrx.sequentialBuild([
        layer.inputShape({height: 28, width: 28, depth: 1}),
        ...templates.simpleCNN(), // conv [3, 3] stride = 1 "same" -> maxPool [2, 2] stride = 2 "valid" -> conv [3, 3] stride = 1 "same" -> maxPool [2, 2] stride = 2 "valid" -> dense: 128 -> 64 -> 32
        layer.connectedLayer(10, 'softmax')
    ]);

    nrx.configure({
        /* ... other configs */
        visualizerPlugins: [
            modelVisualizer(),
            lossVisualizer(),
            lossLandscapeVisualizer()
        ]
    })

    await nrx.train(X, Y, 'categorical_cross_entropy', 1000, 12);

})()
`}
                </code>
            </pre>
        </section>
    );
}