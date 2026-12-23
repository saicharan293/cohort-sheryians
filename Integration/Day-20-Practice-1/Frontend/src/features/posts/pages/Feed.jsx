import React, { useEffect } from 'react'
import '../style/Feed.scss'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'
import Navbar from '../components/Navbar'

const Feed = () => {

    const { handleFeed, loading, feed, handleLike, handleUnlike } = usePost();

    useEffect(()=>{
        handleFeed();
    },[]);

    
    if(loading){
        return(
            <main>
                <h1>Loading...</h1>
            </main>
        )
    }
    

    return (
        <main>
            <div className="post-container">
                <Navbar />
                {feed?.map((post, idx) => (
                    <Post key={idx} user={post.user} post={post} handleLike={handleLike} handleUnlike={handleUnlike}/>
                ))}
            </div>
        </main>
    )
}

export default Feed