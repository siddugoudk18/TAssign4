function PostCard({ post }) {
  return (
    <div className="post-card">
      <h3>{post.author}</h3>
      <img src={post.download_url} alt="" width={100} height={100} />
    </div>
  );
}

export default PostCard;
