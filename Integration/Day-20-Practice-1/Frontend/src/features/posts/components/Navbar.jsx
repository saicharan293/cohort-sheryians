import React from 'react'
import { useNavigate } from 'react-router';
const Navbar = () => {
    const navigate = useNavigate();
    return (
        <nav>
            <h3>Insta</h3>
            <button className='button primary-button' onClick={() => navigate("/create-post")}>Create Post</button>
        </nav>
    )
}

export default Navbar