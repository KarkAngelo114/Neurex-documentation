import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGet } from "../scripts/http";
import { convertTime } from "../scripts";
import { Footer } from "../custom-components/footer";
import { BlogListSkeleton } from '../custom-components/placeholder'; 


export const BlogList = () => {
    const navigate = useNavigate();
    const [articles, setArticles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        (async () => {
            await Promise.all([
                getArticles()
            ]);
        })();
    },[]);

    const getArticles = async () => {
        const {data, StatusCode} = await useGet("/get-articles");

        if (StatusCode != 200) {
            setIsLoading(false);
            setArticles([]);
            return;
        }

        console.log(data);
        setTimeout(() => {
            setIsLoading(false)
            setArticles([...data].sort((a, b) => b.posted_at.localeCompare(a.posted_at)));
        }, 1500);
        
    }

    if (!isLoading && articles.length == 0) {
        return ( 
            <>
                <div style={{width: "100%", height:"350px", display:"grid", placeItems:"center", textAlign:"center"}}>
                    <div>
                        <p>It looks like there are no latest talks for now</p>
                        <p style={{cursor:"pointer"}} onClick={() => navigate(-1)}><span><FontAwesomeIcon icon={faArrowLeft}/> Go Back</span></p>
                    </div>
                </div>
            </>
        );
    }


    return (
        <>
            <header>
                <div className="header-left-branding">
                    <img src = "nrx-logo.png" className="img-logo" onClick={() => navigate(-1)}/>
                    <p>Neurex <span style={{fontWeight:'normal'}}>Blog</span></p>
                </div>
            </header>


            <section className="blog-list-container">
                <div>
                    <p><b>Latest Blogs</b></p>

                    {isLoading ? (
                        <BlogListSkeleton/>
                    ): (null)}

                    
                    {!isLoading && articles.length > 0 ? (
                        articles.map((article, idx) => (
                            <div key={idx} className="article-list-div" onClick={() => navigate(`/read?title=${encodeURIComponent(article.article_title)}&id=${encodeURIComponent(article.article_id)}`)}>
                                <div className="article-div-container">
                                    <img src={article.thumbnail_link} className="thumbnail"/>
                                </div>
                                <div className="article-div-container">
                                    <h2>{article.article_title}</h2>
                                    <p>{convertTime(article.posted_at)} - Posted by: {article.author}</p>
                                </div>
                            </div>
                        ))
                    ) : !isLoading && articles.length == 0 ? (
                        <>
                            <div style={{width: "100%", height:"350px", display:"grid", placeItems:"center", textAlign:"center"}}>
                                <div>
                                    <p>It looks like there are no latest talks for now</p>
                                    <p style={{cursor:"pointer"}} onClick={() => navigate(-1)}><span><FontAwesomeIcon icon={faArrowLeft}/> Go Back</span></p>
                                </div>
                            </div>
                        </>
                    ) : (null)}
                </div>
                <div>
                
                </div>
            </section>

            <Footer/>
        </>
    );
}