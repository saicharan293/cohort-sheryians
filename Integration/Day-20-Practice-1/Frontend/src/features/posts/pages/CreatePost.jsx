import React from 'react'
import '../style/createPost.scss'
import { usePost } from '../hooks/usePost'
import { useState } from 'react'
import { useRef } from 'react';
import { useNavigate } from 'react-router';

const CreatePost = () => {
    const [caption, setCaption] = useState("");
    const imageInputRef = useRef(null);
    const navigate = useNavigate();

    const { loading, handleCreatePost } = usePost();

    const handleSubmit = async(e) =>{
        e.preventDefault();

        try {
            const res = await handleCreatePost(caption, imageInputRef.current.files[0]);
            console.log(res);
            navigate('/feed');
        } catch (error) {
            console.error(error)
        }
    }

    if(loading){
        return(
            <main>
                <h1>loading...</h1>
            </main>
        )
    }

    return (
        <main className='create-post-container'>
            <div className="post-container">
                <h1>Create Post</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="image" className='image-label'>Select Image</label>
                    <input hidden type="file" name='image' id='image' ref={imageInputRef}/>
                    <input 
                        type="text" 
                        name='caption' 
                        className='caption' 
                        placeholder='Enter Caption' 
                        value={caption} 
                        onChange={e => setCaption(e.target.value)}/>
                    <button className='button primary-button'>Create</button>
                </form>
            </div>
        </main>
    )
}

export default CreatePost