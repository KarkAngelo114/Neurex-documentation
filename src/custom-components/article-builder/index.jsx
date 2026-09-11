import { faCode, faFileText, faH, faImage, faTerminal, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import "./index.css";
import "./language.css";
import { Button_With_Tooltip } from "./button-with-tooltip";

const EMPTY_BLOCKS = [];

function getRandom9DigitNumber() {
    const min = 100000000;
    const max = 999999999;
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const ArticleBuilder = ({ value, onChange, loadExistingStructure = EMPTY_BLOCKS }) => {
    const isControlled = value !== undefined;
    const [internalBlocks, setInternalBlocks] = useState(loadExistingStructure);
    const articleBlocks = isControlled ? value : internalBlocks;

    useEffect(() => {
        if (!isControlled) {
            setInternalBlocks(loadExistingStructure ?? []);
        }
    }, [isControlled, loadExistingStructure]);

    const setArticleBlocks = (nextBlocks) => {
        const resolvedBlocks = typeof nextBlocks === "function"
            ? nextBlocks(articleBlocks)
            : nextBlocks;

        if (!isControlled) {
            setInternalBlocks(resolvedBlocks);
        }
        onChange?.(resolvedBlocks);

        
    };

    const addBlock = (block) => {
        setArticleBlocks(prevBlocks => [...prevBlocks, block]);
    };

    // A helper function to update the content of a specific block
    const updateBlockContent = (id, newContent) => {
        setArticleBlocks(prevBlocks => 
            prevBlocks.map(block => 
                block.block_id === id ? { ...block, content: newContent } : block
            )
        );
    };

    // helper function use for the code block when selecting languages
    const updateBlockField = (id, key, value) => {
        setArticleBlocks(prevBlocks => 
            prevBlocks.map(block => 
                block.block_id === id ? { ...block, [key]: value } : block
            )
        );
    };

    // A helper function to delete a block
    const deleteBlock = (id) => {
        setArticleBlocks(prevBlocks => prevBlocks.filter(block => block.block_id !== id));
    };

    const addParagraphBlock = () => addBlock({ block_id: getRandom9DigitNumber(), type: "paragraph", content: "" });
    const addHeading = (type) => addBlock({ block_id: getRandom9DigitNumber(), type, content: "" });
    const addCodeBlock = () => addBlock({ block_id: getRandom9DigitNumber(), type: "code", content: "", language: "" });
    const addCMDBlock = () => addBlock({ block_id: getRandom9DigitNumber(), type: "cmd", content: "" });
    const addImageBlock = () => addBlock({ block_id: getRandom9DigitNumber(), type: "image", content: "" });
    
    return (
        <>
            <div className="document-editor">
                <div className="document-editor-sub-container">
                    
                    {articleBlocks.length > 0 ? (
                        articleBlocks.map((block) => (
                            <div key={block.block_id} className="article-block" style={{ marginBottom: "15px" }}>
                                <div className="block-options">
                                    <p className="block-type">{block.type}</p>
                                    <Button_With_Tooltip text={"Delete this block"} JSX_element={<FontAwesomeIcon icon={faTrash}/>} onClick={() => deleteBlock(block.block_id)}/>
                                </div>

                                {block.type === "paragraph" && (
                                    <div className="paragraph-text-container">
                                        <textarea 
                                            className="paragraph-text-area" 
                                            value={block.content} 
                                            onChange={(e) => updateBlockContent(block.block_id, e.target.value)}
                                            placeholder="Write your paragraph here..."
                                        />
                                    </div>
                                )}

                                {block.type === "code" && (
                                    <div className="code-text-container">
                                        <div style={{ marginBottom: "8px" }}>
                                            <select 
                                                value={block.language || ""} 
                                                onChange={(e) => updateBlockField(block.block_id, "language", e.target.value)}
                                            >
                                                <option value="">Select Language</option>
                                                <option value="javascript">JavaScript</option>
                                                <option value="python">Python</option>
                                                <option value="html">HTML</option>
                                                <option value="css">CSS</option>
                                                <option value="typescript">TypeScript</option>
                                                <option value="none">None</option>
                                            </select>
                                        </div>
                                        
                                        <textarea
                                            className="code-text-area"
                                            spellCheck="false"
                                            autoCorrect="off"
                                            value={block.content}
                                            onChange={(e) => updateBlockField(block.block_id, "content", e.target.value)}
                                            placeholder="Write your code here..."
                                        />
                                    </div>
                                )}
                                {block.type === "cmd" && (
                                     <div className="code-text-container">
                                        
                                        <textarea
                                            className="cmd-text-area"
                                            spellCheck="false"
                                            autoCorrect="on"
                                            value={block.content || ""}
                                            onChange={(e) => updateBlockContent(block.block_id, e.target.value)}
                                        />
                                     </div>
                                )}
                                {block.type === "image" && (
                                    <div className="image-block-container">
                                        <input
                                            type="url"
                                            value={block.url || ""}
                                            onChange={(e) => updateBlockField(block.block_id, "content", e.target.value)}
                                            placeholder="Paste an image URL..."
                                        />
                                        {block.content && <img src={block.content} alt="Article" />}
                                    </div>
                                )}
                                {(block.type === "heading" || block.type === "sub heading") && (
                                     <div className="heading-text-container">
                                        
                                        <input
                                            type="text"
                                            className={block.type === "heading" ? "heading-text-area": "sub-heading-text-area"}
                                            spellCheck="false"
                                            autoCorrect="on"
                                            value={block.content || ""}
                                            onChange={(e) => updateBlockContent(block.block_id, e.target.value)}
                                        />
                                     </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <p style={{ textAlign: "center", color: "#666" }}>No blocks added yet. Click an icon below to start writing.</p>
                    )}
                </div>
                
                <div style={{textAlign:"center", width:"100%", padding:'10px', display:"grid", placeItems:"center", paddingBottom:"5%"}}>
                    <div style={{display:'flex', gap:"10px", alignItems:'center', width:"fit-content"}}>
                        <Button_With_Tooltip text={"Adds a text block. Use for writing long paragraphs."} JSX_element={<FontAwesomeIcon icon={faFileText}/>} onClick={() => addParagraphBlock()}/>
                        <Button_With_Tooltip text={"Adds a code block. Use to show sample code snippets."} JSX_element={<FontAwesomeIcon icon={faCode}/>} onClick={() => addCodeBlock()}/>
                        <Button_With_Tooltip text={"Adds a CMD line. Use for showing terminal commands"} JSX_element={<FontAwesomeIcon icon={faTerminal}/>} onClick={() => addCMDBlock()}/>
                        <Button_With_Tooltip text={"Adds an image block."} JSX_element={<FontAwesomeIcon icon={faImage}/>} onClick={() => addImageBlock()}/>
                        <Button_With_Tooltip text={"Adds a Heading."} JSX_element={<FontAwesomeIcon icon={faH} style={{fontFamily:"italic", fontWeight:"bolder"}}/>} onClick={() => addHeading("heading")}/>
                        <Button_With_Tooltip text={"Adds a sub heading."} JSX_element={<FontAwesomeIcon icon={faH} style={{fontFamily:"italic", fontSize:"0.8rem"}}/>} onClick={() => addHeading("sub heading")}/>
                    </div>
                </div>
            </div>
        </>
    );
}

export const ReadOnlyArticle = ({articleBlocks = []}) => {
    console.log(articleBlocks)
    useEffect(() => {
        (() => {
            window.hljs.highlightAll();
        })();
    });

    return (
        <>
            <div className="article-main-container">
                <div className="article-structure">
                    {articleBlocks.map((block, idx) => (
                        <div key={idx} className="article-block-container">
                            {block.type === "code" && (
                                <div className="code-block">
                                    <pre>
                                        <code className="language-js">
    {block.content}
                                        </code>
                                    </pre>
                                </div>
                            )}

                            {block.type === "heading" ? (
                                <>
                                    <h1>{block.content}</h1>
                                </>
                            ) : block.type === "sub heading" ? (
                                <>
                                    <h2>{block.content}</h2>
                                </>
                            ) : (null)}

                            {block.type === "paragraph" && (
                                <>
                                    <div style={{color:"black", fontSize:'1.2rem'}}>
                                        <pre style={{fontFamily:"system-ui", textWrap:'wrap', overflow:'hidden'}}>
                                            {block.content}
                                        </pre>
                                    </div>
                                </>
                            )}
                            {block.type === "image" && (
                                <>
                                    <div className="image-block-container">
                                        {block.content && <img src={block.content} alt="Article" />}
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}