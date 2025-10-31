
import {useEffect,useState} from "react";

function PostsPage() {
  const [posts,setPosts]=useState([]);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
      .then((res)=>res.json())
      .then((data)=>setPosts(data));
  },[]);

  return (
    <div style={{padding:"20px"}}>
      <h2 style={{textAlign:"center"}}>Posts</h2>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(3,1fr)",
          gap:"20px",
          marginTop:"20px",
        }}
      >
        {posts.map((p) => (
          <div
            key={p.id}
            style={{
              border:"1px solid #ccc",
              borderRadius:"8px",
              padding:"15px",
              backgroundColor:"#fff",
            }}
          >
            <h4 style={{color:"#333" }}>{p.title}</h4>
            <p style={{color:"gray",fontSize:"14px"}}>{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PostsPage;
