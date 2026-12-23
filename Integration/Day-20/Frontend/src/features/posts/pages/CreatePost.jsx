import React from 'react'
import '../styles/createPost.scss';
import { useState } from 'react';
import { useRef } from 'react';
import { usePost } from '../hooks/usePost';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';

const CreatePost = () => {

    const [caption, setCaption] = useState("");
    const postImageInputFieldRef = useRef(null);

    const {loading, handleCreatePost} = usePost();
    const navigate = useNavigate();

    const handleSubmit = async(e) => {
        e.preventDefault();

        const file = postImageInputFieldRef.current.files[0];
        await handleCreatePost(file, caption);
        navigate('/feed');
    }

    if(loading){
        return(
            <main>
                <h1>Creating post...</h1>
            </main>
        )
    }

    return (
        <main className="create-post-page">
            <div className="form-container">
                <h1>Create Post</h1>
                <form onSubmit={handleSubmit}>
                    <label className='post-image-label' htmlFor="postImage">Select Image</label>
                    <input 
                        hidden 
                        type="file" 
                        name='postImage' 
                        id='postImage' 
                        ref={postImageInputFieldRef} 
                    />
                    <input 
                        type="text" 
                        name='caption' 
                        value={caption} 
                        onChange={e => setCaption(e.target.value)} 
                        placeholder='Enter caption here'
                    />

                    <button className='button primary-button'>Create Post</button>
                </form>
            </div>
        </main>
    )
}

export default CreatePost