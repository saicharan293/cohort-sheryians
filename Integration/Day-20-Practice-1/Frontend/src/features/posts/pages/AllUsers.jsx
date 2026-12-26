import React from 'react'
import '../style/allUsers.scss'

const AllUsers = ({followers, others, handleFollow, following}) => {
    // console.log(following)
    return (
        <aside className='allusers-container'>
            <div className="followers users-section">
                <h3>Your Followers</h3>
                {followers?.map(({_id, follower}) => (
                    <div className="follower user" key={_id}>
                        <div className="image-section">
                            <img src={follower.profileImageUrl} alt="" />
                        </div>
                        <p>{follower.username}</p>
                    </div>
                ))}
            </div>
            <div className="following users-section">
                <h3>You are following</h3>
                {following?.map((user) => (
                    <div className="user" key={user._id}>
                        <div className="image-section">
                            <img src={user.toWho.profileImageUrl} alt={user.toWho.username} />
                        </div>
                        <p>{user.toWho.username}</p>
                    </div>
                ))}

            </div>
            <div className="other-users users-section">
                <h3>Other users</h3>
                {others?.map((user, idx) => {
                    return <div className="user" key={idx}>
                        <div className="image-section">
                            <img src={user.profileImageUrl} alt="" />
                        </div>
                        <div className="user-action">
                            <p>{user.username}</p>
                            <button className='button primary-button' onClick={()=>handleFollow(user._id)}>Follow</button>
                        </div>
                    </div>
                })}
            </div>
        </aside>
    )
}

export default AllUsers