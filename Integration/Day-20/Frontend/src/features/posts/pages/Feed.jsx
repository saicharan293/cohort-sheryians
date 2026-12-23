import React, { useEffect } from 'react'
import '../styles/feed.scss'
import Post from '../components/Post'
import { usePost } from '../hooks/usePost'
import Nav from '../../shared/components/Nav'

const Feed = () => {

  const { feed, handleGetFeed, loading, handleLikePost, handleUnlikePost } = usePost();

  useEffect(()=>{
    handleGetFeed();
  },[])

  if(loading || !feed){
    return (
      <main>
        <h1>Feed is loading...</h1>
      </main>
    )
  }
  return (
    <main className='feed-page'>
      <Nav />
        <div className="feed">
            <div className="posts">
                {/* <Post /> */}
                {feed.map(post => {
                  return <Post user={post.user} post= {post} loading = {loading} handleLikePost={handleLikePost} handleUnlikePost={handleUnlikePost}/>
                })}
            </div>
        </div>
    </main>
  )
}

export default Feed