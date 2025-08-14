    import { useQuery } from "@tanstack/react-query";
    import PostListItem from "./PostListItem";
    import axios from "axios"
    import { useAuth } from "@clerk/clerk-react";
    const fetchSavedPosts = async (token)=>{

    const res = await axios.get(`${import.meta.env.VITE_API_URL}/users/saved`,{
            headers:{
            Authorization: `Bearer ${token}`
        }
        });
    
    return res.data;
    }
    function PostList() {
    const {getToken} = useAuth();

    const {data,error,isLoading} = useQuery(
        {
        queryKey:["savedposts"],
        queryFn:async ()=>{
                const token = await getToken()
                return fetchSavedPosts(token)},
        }
    )
    if(isLoading) return "Loading..."
    if(error) return "An error has occured: "+ error.message
    if(!data || data.length === 0)   return <span className="mt-8 font-semibold text-lg">Add posts to your favorites list to see them here</span>;
    return (
          <div className="flex flex-col gap-12 mb-8 ">
          {data.map((post) => (
            <PostListItem key={post._id} post={post}/>
          ))}
        </div>
    );
    }

    export default PostList;
