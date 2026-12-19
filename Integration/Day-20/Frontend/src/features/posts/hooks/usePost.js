import { useContext } from "react"
import { PostContext } from '../post.context'
import  { getFeed } from '../services/post.api'
export const usePost = () => {

    const context = useContext(PostContext);

    const { loading, setLoading, post, setPost, feed, setFeed} = context;

    const handlGetFeed = async() => {
        try {
            setLoading(true);
            const response = await getFeed();

            setFeed(response.data);
            console.log(response.data);
            setLoading(false)
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    return { loading, feed, post, handlGetFeed}
}