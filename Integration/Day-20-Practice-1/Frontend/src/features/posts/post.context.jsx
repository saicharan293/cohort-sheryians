import { createContext, useState } from "react";

export const PostContext = createContext();

export const PostContextProvider = ({children}) => {
    const [post, setPost] = useState(null);
    const [feed, setFeed] = useState(null);
    
    const [loading, setLoading] = useState(false);
    const [refresh, setRefresh] = useState(false);

    const [followers, setFollowers] = useState(null);
    const [others, setOthers] = useState(null);
    const [following, setFollowing] = useState(null);

    return(
        <PostContext.Provider value={{ post, setPost, feed, setFeed, loading, setLoading, refresh, setRefresh, followers, setFollowers, others, setOthers, following, setFollowing }}>
            {children}
        </PostContext.Provider>
    )
}