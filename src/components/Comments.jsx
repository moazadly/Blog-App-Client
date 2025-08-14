import Comment from "./Comment";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query"
import axios from "axios"
import { useAuth,useUser } from "@clerk/clerk-react";
import {toast} from "react-toastify"
import { useRef } from "react";
import {Link} from "react-router-dom"
const fetchComments = async (postId)=>{
  const res = await   axios.get(`${import.meta.env.VITE_API_URL}/comments/${postId}`);
  return res.data;
}
function Comments({postId}) {
  const {user,isSignedIn} = useUser()
  const {getToken} = useAuth();
  const queryClient = useQueryClient()
  const descRef = useRef();


  const {isPending,error,data} = useQuery({
    queryKey: ["comments",postId],
    queryFn: ()=> fetchComments(postId),
  })



    const mutation = useMutation({
    mutationFn: async (newComment) =>{
      const token = await getToken()
      return axios.post(`${import.meta.env.VITE_API_URL}/comments/${postId}`,newComment,{
        headers:{
        Authorization: `Bearer ${token}`
       }
      }
    )
    },
    onSuccess: ()=> {
      descRef.current.value = "";
      queryClient.invalidateQueries({queryKey: ["comments",postId]})
    },
    onError: ()=>{
      toast.error(`faild to published comment!`)
    }
  })


  const handelSubmit = (e)=>{
    e.preventDefault();
    const formData = new FormData(e.target)
    const data = {
      desc: formData.get("desc")
    };
    
    mutation.mutate(data)
  }
  return (
    <div className="flex flex-col gap-8 lg:w-3/5 mb-12">
      <h1 className="text-xl text-gray-500 underline">Comments</h1>
      {isSignedIn ?       <form onSubmit={handelSubmit} className="flex items-center justify-between w-full gap-8">
        <textarea
        ref={descRef} 
          name="desc"
          placeholder="Write a comment..."
          className="w-full p-4 rounded-xl"
        ></textarea>
        <button disabled={mutation.isPending}
              className="bg-blue-800 text-white font-medium rounded-xl p-2 mt-4 w-36 disabled:bg-blue-400 disabled:cursor-not-allowed"
        >
          {mutation.isPending?"Sending...":"Send"}
        </button>
      </form> : <div>You Should <Link to="/register" className='text-[#2348af] underline font-semibold'>Login</Link> first to comment in this post!</div>}

      {
      isPending 
      ? "Loading..."
      : error 
      ? "Error! Can't loading the comments"
      : (
      <>
          {
            mutation.isPending && (
              <Comment comment={
                {
                  desc: `${mutation.variables.desc} (Sending...)`,
                  updatedAt: new Date(),
                  user: {
                    img: user.imageUrl,
                    username: user.username,
                  }
                }
              }/>
            )
          }
          {
            data.map((comment)=>{
              return <Comment key={comment._id} comment={comment} postId={postId}/>
            })
          }
      </>)
      }

    </div>
  );
}

export default Comments;
