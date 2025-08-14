import React from 'react'
import SavedList from "../components/SavedList"
import { useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
export default function SavePostsPage() {
    const { isLoaded, isSignedIn } = useUser();
      if (isLoaded && !isSignedIn) return <div>You Should <Link to="/register" className='text-[#2348af] underline font-semibold'>Login</Link> first to see saved posts!</div>;
  return (
    <div>        
      <h1 className="my-8 text-2xl text-gray-600">Saved Posts</h1>
        <SavedList />
    </div>
  )
}
