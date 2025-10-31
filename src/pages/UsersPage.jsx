import {useEffect,useState} from "react";

function UsersPage() {
  const [users,setUsers]=useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  },[]);

  return (
    <div style={{padding:"20px"}}>
      <h2 style={{textAlign:"center"}}>Users</h2>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(4,1fr)",
          gap:"20px",
          marginTop:"20px",
        }}
      >
        {users.map((u) => (
          <div
            key={u.id}
            style={{
              border:"1px solid #ccc",
              borderRadius:"8px",
              padding:"10px",
              textAlign:"center",
              backgroundColor:"#fff",
            }}
          >
            <img
              src={`https://picsum.photos/200?random=${u.id}`}
              alt={u.name}
              style={{
                width:"100%",
                height:"150px",
                objectFit:"cover",
                borderRadius:"6px",
              }}
            />
            <h4>{u.name}</h4>
            <p style={{color:"gray",fontSize:"14px"}}>{u.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsersPage;
