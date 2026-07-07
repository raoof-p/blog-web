import React from 'react'
import { BlogCard } from './components/BlogCard'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getBlogs } from '../redux/slices/blogSlice'

export const BlogPage = () => {
  const  dispatch = useDispatch()
  const blogState = useSelector((state) => state.blog)
     useEffect(()=>{
        dispatch(getBlogs())
     },[])
     if (blogState.isLoading) {
        return <div>Loading</div>
     }
     if (blogState.isError) {
        return <h1>{blogState.errorMessage}</h1>
     }
  return (
     <div className='flex flex-row gap-4 flex-wrap p-5 '>
       {blogState.blogsList.map((blog) => {
         console.log("gg",blog)
       return <BlogCard key={blog.id} Blog={blog} />
        })}
        </div>
  )
}

