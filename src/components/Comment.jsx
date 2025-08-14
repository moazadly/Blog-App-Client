import Image from "./Image";
import {format} from "timeago.js" 
import { useUser,useAuth } from "@clerk/clerk-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

function Comment({comment,postId}) {
  const {user} = useUser()
  const {getToken} = useAuth();
  const queryClient = useQueryClient();

  const [showCommentActions,setShowCommentActions] = useState(false)
  console.log(comment)
    const deleteMutation = useMutation({
    mutationFn: async ()=>{
      const token = await getToken();
      return axios.delete(`${import.meta.env.VITE_API_URL}/comments/${comment._id}`,{
          headers:{
            Authorization: `Bearer ${token}`,
          }
        })
    },
    onSuccess:()=>{
      toast.success("comment deleted successfully!")
      queryClient.invalidateQueries({queryKey:["comments",postId]})
    },
    onError:(e)=>{
      toast.error("can't delete this comment!" + e.response.data)
    }
  })

  const handelCommentCopy = async ()=>{
    try {
      await navigator.clipboard.writeText(comment.desc);
      setShowCommentActions(!showCommentActions)
      toast.success("comment content copied!")
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }
  const handelDeletedComments = ()=>{
    deleteMutation.mutate()
    setShowCommentActions(!showCommentActions)
  }
  return (
    <div className="p-4 bg-slate-50 rounded-xl mb-8">
      <div className="flex items-center gap-4">
        <Image
          path= {comment.user.img}
          className="w-10 h-10 rounded-full object-cover"
          w="40"
        ></Image>
        <span className="font-medium">{comment.user.username}</span>
        <span className="text-sm text-gray-500">{format(comment.updatedAt)}</span>
        {user?.firstName === comment.user.username &&         <div className="ms-auto me-8 relative">
            <div className="w-12 cursor-pointer" onClick={()=>setShowCommentActions(!showCommentActions)}><img src="/more.png" alt="" /></div>
            {showCommentActions &&  <div className="bg-slate-50 flex flex-col absolute top-[80%] left-1/2 -translate-x-1/2 p-5 rounded-md gap-6 shadow-[0_4px_8px_0_rgba(0,0,0,0.1)]">
              <div className="flex items-center cursor-pointer font-medium text-lg" onClick={handelDeletedComments}><div className="w-6 me-3"><img src="/delete.png" alt="" /></div>Delete</div>
              <div className="flex items-center cursor-pointer font-medium text-lg" onClick={handelCommentCopy}><div className="w-6 me-3"><img src="/copy.png" alt="" /></div>Copy</div>
            </div>}
        </div>}

      </div>
      <div className="mt-4">
        <p>
          {comment.desc}
        </p>
      </div>
    </div>
  );
}

export default Comment;
