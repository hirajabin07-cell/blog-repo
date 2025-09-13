import React from "react";
import { useParams } from "react-router-dom";
import { useFetchData } from "../../hooks";
import { Loader } from "../Loader";

export const BlogDetails = () => {
  const { id } = useParams();
  console.log("id...",id);

  const {
    data: blog,
    isPending,
    error,
  } = useFetchData(`http://localhost:8001/blogs/${id}`);
  const handleDelete =() =>{
    fetch(`http://localhost:8001/blogs/${blog.id}`,{
      method : "delete"
    }).then
   

  };

  console.log("blog:::", blog);
  return (
    <div className="blog-details">
      {error && <div>{error}</div>}
      {isPending && <Loader />}
      {blog && (
        <article>
          <h1>Title: {blog.title}</h1>
          <h3>Author: {blog.author}</h3>
          <p>{blog.body}</p>
          <button onClick={handleDelete} >Delete Blog</button>
        </article>
        
      )}
    </div>
  );
};
