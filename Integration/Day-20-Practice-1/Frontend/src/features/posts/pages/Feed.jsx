import React, { useEffect } from 'react'
import '../style/Feed.scss'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'
import Navbar from '../components/Navbar'
import AllUsers from './AllUsers'

const Feed = () => {

    const { handleFeed, loading, feed, handleLike, handleUnlike, followers } = usePost();
    console.log(followers);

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
            <AllUsers followers = {followers}/>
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