import { useContext, useEffect } from "react"
import { PostContext } from '../post.context'
import  { createPostApi, getFeed, likePostApi, unLikePostApi } from '../services/post.api'

export const usePost = () => {

    const context = useContext(PostContext);

    const { loading, setLoading, post, setPost, feed, setFeed} = context;

    const handleGetFeed = async() => {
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

    const handleCreatePost = async(imageFile, caption) => {
        try {
            setLoading(true);
            const res = await createPostApi(imageFile, caption);
            setFeed([res.data, ...feed]);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
        finally{
            setLoading(false);
        }
    }

    const handleLikePost = async(postId) => {
        try {
            // setLoading(true);
            const res = await likePostApi(postId);
            // setLoading(false);
            await handleGetFeed();
        } catch (error) {
            console.error(error);
        }
        // finally{
        //     setLoading(false);
        // }
    }

    const handleUnlikePost = async(postId) => {
        try{
            // setLoading(true);
            const res = await unLikePostApi(postId);
            // setLoading(false);
            await handleGetFeed();
        }
        catch(error){
            console.error(error);
        }
        // finally{
        //     setLoading(false);
        // }
    }

    return { loading, feed, post, handleGetFeed, handleCreatePost, handleLikePost, handleUnlikePost}
}