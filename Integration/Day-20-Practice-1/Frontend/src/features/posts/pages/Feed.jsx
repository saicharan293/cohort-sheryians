import React, { useEffect } from 'react'
import '../style/Feed.scss'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'
import Navbar from '../components/Navbar'
import AllUsers from './AllUsers'

const Feed = () => {

    const { handleFeed, loading, feed, handleLike, handleUnlike, followers, handleGetFollowers, others, handleOthers, handleFollow, handleFollowing, following } = usePost();
    // console.log(others);

    useEffect(()=>{
        handleFeed();
        handleGetFollowers();
        handleOthers();
        handleFollowing();
    },[]);

    
    if(loading){
        return(
            <main>
                <h1>Loading...</h1>
            </main>
        )
    }
    

    return (
        <main className='feed-container'>
            <AllUsers followers = {followers} others = {others} following={following} />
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