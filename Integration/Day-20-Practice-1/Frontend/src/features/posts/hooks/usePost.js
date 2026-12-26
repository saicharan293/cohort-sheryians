import { useContext } from "react"
import { PostContext } from "../post.context"
import { getFeedApi, likeApi, unlikeApi } from "../services/post.api";
import { createPostApi } from "../../../../../../Day-20/Frontend/src/features/posts/services/post.api";
import { followApi, followingApi, getAllFollowersApi, getOthersApi } from "../../auth/services/auth.api";

export const usePost = () =>{
    const context = useContext(PostContext);
    const { setFeed, setLoading , loading, feed, post, setFollowers, followers, others, setOthers, following, setFollowing } = context;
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
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
        finally{
            setLoading(false);
        }
    }

    const handleUnlike = async(postId) => {
        setLoading(true);
        try {
            await unlikeApi(postId);
            await handleFeed();
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
        finally{
            setLoading(false);
        }
    }

    const handleCreatePost = async(caption, imageFile) => {
        setLoading(true);
        try {
            await createPostApi(caption, imageFile);
            setLoading(false);
        } catch (error) {
            console.error(error);
        }
        finally{
            setLoading(false);
        }
    }

    
    const handleGetFollowers = async() =>{
        try {
            setLoading(true);
            const res = await getAllFollowersApi();
            // console.log(res.data);
            setFollowers(res.data);
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
        finally{
            setLoading(false);
        }
    }

    const handleOthers = async() =>{
        try {
            setLoading(true);
            const res = await getOthersApi();
            // console.log(res.data);
            setOthers(res.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            throw error;
        } finally{
            setLoading(false);
        }
    }

    const handleFollow = async(toWhoId) => {
        try {
            setLoading(true);
            const res = await followApi(toWhoId);
            // return res.data;
            // console.log(res);
            setLoading(false);
        } catch (error) {
            console.error(error);
            throw error;
        } finally{
            setLoading(false);
        }
    }

    const handleFollowing = async() => {
        try {
            setLoading(true);
            const res = await followingApi();
            // console.log(res);
            setFollowing(res.data);
            setLoading(false);
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }

    return { handleFeed, loading, post, feed, handleLike, handleUnlike, handleCreatePost, handleGetFollowers, followers, others, handleOthers, handleFollow, handleFollowing, following}
}