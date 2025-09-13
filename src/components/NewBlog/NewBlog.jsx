import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'

export const NewBlog = () => {
  const [title, setTitle] = useState("");
  const [body, setbody] = useState("");
  const [author, setauthor] = useState("");
  const [isPending,setIsPending]=useState("");
  const navigate=useNavigate()
  const anAddBlog=(e)=>{
    e.preventDefault();
     const blog={
    title:title,
    body:body,
    author:author
  };
  setIsPending(true);
  fetch('http://localhost:8001/blogs' ,{
method:"POST",
headers: {"Content-type":"aplication/json"},
body: JSON.stringify(blog)
  }).then(() =>{
    console.log("Blog created succesfully");
    setIsPending(false);
    navigate.push("/")
  })
};
 
 
  return (
    <div className="create">
      <h2>Add a new blog</h2>
      <form>
        <label>Blog Title:</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>Blog Body</label>
        <textarea
          required
          value={body}
          onChange={(e) => setbody(e.target.value)}
        ></textarea>
        <label>Author</label>
        <select value={author} onChange={(e) =>setauthor(e.target.value)}>
          <option value="Hira">Hira</option>
          <option value="Jabin">Jabin</option>
          <option value="iqra">Iqra</option>
        </select>
       
        {!isPending &&  <button onClick={anAddBlog}>Add Blog</button> }
        {isPending && <button disabled>Adding Blog...</button>}
        
        
      </form>
    </div>
  );
};
