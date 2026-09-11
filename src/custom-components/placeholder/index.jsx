import './styles.css';

/**
 * split view placeholder. Already responsive. On small screens, it stack on top of each other 
 */
export const SplitView = ({children}) => {
    return (
        <>
            <div className='main-placeholder-split-view'>
                {children}
            </div>
        </>
    );
}


export const ListSkeleton = () => {
    return (
        <>
            <div style={{marginBottom:"10px"}}>
                <div className='long-bar-skeleton'></div>
                <div className='short-bar-skeleton'></div>
                <div className='short-bar-skeleton'></div>
                <div className='long-bar-skeleton'></div>
                <div className='short-bar-skeleton'></div>
                <div className='short-bar-skeleton'></div>
            </div>
        </>
    );
}

export const BigBars = () => {
    return (
        <>
            <div>
                    <div className="big-bars-skeleton"></div>
                    <div className="big-bars-skeleton"></div>
                    <div className="big-bars-skeleton"></div>
            </div>
        </>
    );
}

export const Bigbox = () => {
    return (
        <>
            <div className='big-box-skeleton'></div>
        </>
    );
}

export const GridBoxes = ({numBoxes = 4}) => {
    return (
        <>
            <div className='Grid-Template-Boxes'>
                {Array.from({length: numBoxes}).map((_, index) => (
                    <div key={index} className='box-template'/>
                ))}
            </div>
        </>
    );
}

export const BlogListSkeleton = () => {
    return (
        <>
            <div className='blog-list-container-div'>
                <div className='box-skeleton'></div>
                <div>
                    <div className='long-bar-skeleton'></div>
                    <div className='short-bar-skeleton'></div>
                </div>
            </div>
            <div className='blog-list-container-div'>
                <div className='box-skeleton'></div>
                <div>
                    <div className='long-bar-skeleton'></div>
                    <div className='short-bar-skeleton'></div>
                </div>
            </div>
            <div className='blog-list-container-div'>
                <div className='box-skeleton'></div>
                <div>
                    <div className='long-bar-skeleton'></div>
                    <div className='short-bar-skeleton'></div>
                </div>
            </div>
            <div className='blog-list-container-div'>
                <div className='box-skeleton'></div>
                <div>
                    <div className='long-bar-skeleton'></div>
                    <div className='short-bar-skeleton'></div>
                </div>
            </div>
        </>
    );
}