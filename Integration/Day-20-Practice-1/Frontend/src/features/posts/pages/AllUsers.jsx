import React from 'react'
import '../style/allUsers.scss'

const AllUsers = ({followers}) => {
    console.log(followers)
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
                <div className="user">
                    <div className="image-section">
                        <img src="" alt="" />
                    </div>
                    <p>Following Name</p>
                </div>

            </div>
            <div className="other-users users-section">
                <h3>Other users</h3>
                <div className="user">
                    <div className="image-section">
                        <img src="" alt="" />
                    </div>
                    <div className="user-action">
                        <p>Other user Name</p>
                        <button className='button primary-button'>Follow</button>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default AllUsers