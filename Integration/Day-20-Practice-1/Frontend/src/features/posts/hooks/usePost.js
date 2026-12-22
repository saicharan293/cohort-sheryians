import { useContext } from "react"
import { PostContext } from "../post.context"
import { getFeedApi } from "../services/post.api";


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

    return { handleFeed, loading, post, feed}
}