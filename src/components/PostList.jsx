import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import PostListItem from "./PostListItem";
import axios from "axios"
import InfiniteScroll from "react-infinite-scroll-component"
import { useSearchParams } from "react-router-dom";
const fetchPosts = async (pageParam,searchParams)=>{
  const searchParamsObj = Object.fromEntries([...searchParams])

  console.log(searchParamsObj)
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`,{
    params:{page: pageParam,limit: 5 ,...searchParamsObj}
  });
  
  return res.data;
}
function PostList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {data,error,hasNextPage,status,fetchNextPage} = useInfiniteQuery(
    {
      queryKey:["posts", searchParams.toString()],
      queryFn:({pageParam = 1})=>fetchPosts(pageParam,searchParams),
      initialPageParam: 1,
      getNextPageParam: (lastPage,pages) => lastPage.hasMore ? pages.length + 1 : undefined,
    }
  )
  if(status === "loading") return "Loading..."
  if(error) return "An error has occured: "+ error.message
  const allPosts = data?.pages?.flatMap((page)=>page.posts) || []
  return (
  <InfiniteScroll
    dataLength={allPosts.length}
    next={fetchNextPage}
    hasMore={!!hasNextPage}
    loader={
      <div className="flex items-center justify-center">
        <div className="w-6 h-6 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin me-3"></div>
        <span className="font-semibold text-base">Loading more posts...</span>
      </div>
    }
    endMessage={
      <p className="text-center font-semibold text-gray-500">
        Yay! You have seen it all
      </p>
    }
  >
    <div className="flex flex-col gap-12 mb-8 ">
      {allPosts.map((post) => (
        <PostListItem key={post._id} post={post}/>
      ))}
    </div>
  </InfiniteScroll>
  );
}

export default PostList;
