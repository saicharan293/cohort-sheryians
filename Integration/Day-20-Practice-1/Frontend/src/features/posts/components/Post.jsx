import React from 'react'

const Post = ({user, post}) => {
    
    return (
        <div className="post">
            <div className="user">
                <div className="user-image">
                    <img src={user.profileImageUrl} alt="" />
                </div>
                <div className="user-name">
                    {user.username}
                </div>
            </div>
            <div className="post-image">
                <img src={post.imageUrl} alt="" />
            </div>
            <div className="caption">
                <p>{post.caption}</p>
            </div>
        </div>
    )
}

export default Post