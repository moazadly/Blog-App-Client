import { useAuth, useUser } from "@clerk/clerk-react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState,useEffect } from "react";
import {Link, useNavigate} from "react-router-dom"
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import {toast} from "react-toastify"
import MediaUploader from "../components/MediaUploader";

function Write() {
  const [content,setContent] = useState("")
  const [cover,setCover] = useState("");
  const [coverProgress,setCoverProgress] = useState(0);
    const [image,setImage] = useState("");
  const [ImageProgress,setImageProgress] = useState(0);
    const [video,setVideo] = useState("");
  const [videoProgress,setVideoProgress] = useState(0);
  
  useEffect(() => {
    image && setContent(prev=>prev+`<img src="${image.url}" />`)
  
    
  }, [image])
    useEffect(() => {
    video && setContent(prev=>prev+`<iframe className="ql-video" src="${video.url}" />`)
  }, [video])
  const { isLoaded, isSignedIn } = useUser();
  const {getToken} = useAuth();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: async (newPost) =>{
      const token = await getToken()
      return axios.post(`${import.meta.env.VITE_API_URL}/posts`,newPost,{
        headers:{
        Authorization: `Bearer ${token}`
       }
      }

    )
    },
    onSuccess: (res) =>{
      toast.success("published successfully")
      navigate(`/${res.data.post.slug}`);
    }
  })
  if (!isLoaded) {
    return <div>Loading...</div>;
  }
  if (isLoaded && !isSignedIn) return <div>You Should <Link to="/register" className='text-[#2348af] underline font-semibold'>Login</Link>!</div>;
  
  const handelSubmit = (e)=>{
    e.preventDefault();
    const formData = new FormData(e.target)
    const postData = {
     ...Object.fromEntries(formData.entries()),
     content,
      img: cover.filePath || ""
    }
  console.log(postData)
  mutation.mutate(postData)
  }

  return (
    <div className="h-[calc(100vh-96px)] md:h-[calc(100vh-112px)] flex flex-col gap-6 mt-8">
      <h1 className="text-xl font-semibold">Create a New Post</h1>
      <form onSubmit={handelSubmit} className="flex flex-col gap-6 flex-1 mb-6">
        <MediaUploader type="image" setProgress={setCoverProgress} setData={setCover}>
          <button disabled={ 0 < coverProgress && coverProgress < 100} type="button"  className="w-max p-2 shadow-md rounded-xl text-sm text-gray-500 bg-white">
            {0 < coverProgress && coverProgress < 100  ?      <div className="flex items-center justify-center ">
              <div className="w-6 h-6 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin me-3"></div>
              <span className="font-semibold  text-base">Uploading...</span>
            </div>:"Add a cover page"}
        </button>
        </MediaUploader>

        <input
          className="text-4xl font-semibold bg-transparent outline-none"
          type="text"
          placeholder="My Awesome Story"
          name="title"
          required
        />
        <div className="flex flex-1 items-center gap-2">
          <label htmlFor="" className="text-sm">
            Choose a category:
          </label>
          <select name="category" id="" className="p-2 rounded-xl bg-white shadow-md">
            <option value="general">General</option>
            <option value="web-design">Web Design</option>
            <option value="development">Development</option>
            <option value="databases">Databases</option>
            <option value="seo">Search Engines</option>
            <option value="marketing">Marketing</option>
          </select>
        </div>
        <textarea
          name="desc"
          placeholder="A short Descripion"
          className="p-4 rounded-xl bg-white shadow-md"
        ></textarea>
        <div>
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          className="flex-1 rounded-xl bg-white shadow-md min-h-80"
        />
        <div className="flex gap-2 justify-end mt-3">
                  <MediaUploader type="image" setProgress={setImageProgress} setData={setImage}>
          <button disabled={ 0 < ImageProgress && ImageProgress < 100} type="button"  className="w-max p-2 shadow-md rounded-xl text-sm text-gray-500 bg-white">
            {0 < ImageProgress && ImageProgress < 100  ?      <div className="flex items-center justify-center h-8">
              <div className="w-6 h-6 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin me-3"></div>
              <span className="font-semibold  text-base">Uploading...</span>
            </div>:          <div className="flex items-center h-8"><span className="me-2 text-black">Upload Image</span>
          <div className="w-8 h-8"><img src="/image.png" alt="upload image"/></div></div>}


        </button>
        </MediaUploader>
                  <MediaUploader type="video" setProgress={setVideoProgress} setData={setVideo}>
          <button disabled={ 0 < videoProgress && videoProgress < 100} type="button"  className="w-max p-2 shadow-md rounded-xl text-sm text-gray-500 bg-white">
            {0 < videoProgress && videoProgress < 100  ?      <div className="flex items-center justify-center h-8">
              <div className="w-6 h-6 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin me-3"></div>
              <span className="font-semibold  text-base">Uploading...</span>
            </div>:           <div className="flex items-center  h-8"><span className="me-2 text-black">Upload Video</span>
          <div className="w-8 h-8"><img src="/uploading.png" alt="upload video"/></div></div>}
        </button>
        </MediaUploader>
        </div>
        </div>

        <button
        disabled={mutation.isPending || (0 < coverProgress && coverProgress < 100) || (0 < ImageProgress && ImageProgress < 100) ||(0 < videoProgress && videoProgress < 100)}
        className="bg-blue-800 text-white font-medium rounded-xl p-2 mt-4 w-36 disabled:bg-blue-400 disabled:cursor-not-allowed">
          {mutation.isPending?"Sending...":"Send"}
        </button>
        {mutation.isError && <span>an error occurred: {mutation.error.message}</span>}
      </form>
    </div>
  );
}

export default Write;
