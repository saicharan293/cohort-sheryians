import { useContext } from "react"
import { PostContext } from "../post.context"
import { getFeedApi, likeApi } from "../services/post.api";


export const usePost = () =>{
    const context = useContext(PostContext);
    const { setFeed, setLoading , loading, feed, post } = context;

    const handleFeed = async() => {
        setLoading(true);
        try {
            const res = await getFeedApi();
            // console.log(res);
            setFeed(res.data);
        } catch (error) {
            console.error(error);
            throw error;
        }
        finally{
            setLoading(false);
        }
    }

    const handleLike = async(postId) =>{
        setLoading(true)
        try {
            await likeApi(postId);
            await handleFeed();
        } catch (error) {
            console.error(error);
        }
    }

    return { handleFeed, loading, post, feed, handleLike}
}