import { useState } from "react";
import PostList from "../components/PostList";
import SideMenu from "../components/SideMenu";
function PostListPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-8">
      <h1 className="mb-8 text-2xl font-semibold">Devlopment Blog</h1>
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden bg-blue-800 text-white text-sm px-2 py-2 mb-4 rounded-2xl"
      >
        {open ? "Close" : "Filter or Search"}
      </button>
      <div className="flex flex-col-reverse md:flex-row justify-between">
        <div className="min-w-[550px]">
          <PostList />
        </div>
        <div className={`${open ? "block" : "hidden"} md:block`}>
          <SideMenu />
        </div>
      </div>
    </div>
  );
}

export default PostListPage;
