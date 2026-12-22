import React, { useEffect } from 'react'
import '../style/Feed.scss'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'

const Feed = () => {

    const { handleFeed, loading, feed } = usePost();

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
                {feed?.map((post, idx) => (
                    <Post key={idx} user={post.user} post={post}/>
                ))}
            </div>
        </main>
    )
}

export default Feed