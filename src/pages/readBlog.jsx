import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useGet } from '../scripts/http';
import { toast } from "react-toastify";
import { convertTime } from '../scripts';
import { Footer } from '../custom-components/footer';
import { ReadOnlyArticle } from '../custom-components/article-builder'



export const ReadBlog = () => {
    const navigate = useNavigate();
    const { search } = useLocation();
    const params = new URLSearchParams(search);
    const article_id = params.get('id');
    const [articleBlocks, setArticleBlocks] = useState([]);
    const [articleMeta, setArticleMeta] = useState({
        title: "",
        author: "",
        posted_at: "",
        thumbnail: ""
    });

    useEffect(() => {
        (async () => {
            await Promise.all([
                getArticle()
            ]);
        })();

    }, [article_id]);

    const getArticle = async () => {
        const {StatusCode, data} = await useGet(`/get-article?id=${encodeURIComponent(article_id)}`);

        if (StatusCode != 200) {
            toast.error(`${StatusCode} Failed to fetch article`);
            return;
        } 

        setArticleMeta({
            title: data.title || "Untitle",
            author: data.author || "Anonymous Author",
            thumbnail: data.thumbnail,
            posted_at: data.posted_at
        });

        console.log(data.blocks)
        setArticleBlocks(data.blocks);
        window.hljs.highlightAll();
    }

    return (
        <>
            <header>
                <div className="header-left-branding">
                    <img src = "nrx-logo.png" className="img-logo" onClick={() => navigate(-1)}/>
                    <p>Neurex <span style={{fontWeight:'normal'}}>Blog</span></p>
                </div>
            </header>

            <div className="top-header">
                <p onClick={() => navigate(-1)} style={{cursor:"pointer"}}><span><FontAwesomeIcon icon={faArrowLeft}/></span></p>
            </div>

            <section className="article-main-container">
                <div className="meta">
                    <h1 className="title-head">{articleMeta.title}</h1>
                    <p>{convertTime(articleMeta.posted_at)}</p>
                    <br/><hr/><br/>
                    <p>Posted by: {articleMeta.author}</p>
                    <div className="thumbnail-container">
                        <img src = {articleMeta.thumbnail || null} className="thumbnail"/>
                    </div>
                </div>

                <ReadOnlyArticle articleBlocks={articleBlocks}/>
                
            </section>

            <Footer/>
        </>
    );
}