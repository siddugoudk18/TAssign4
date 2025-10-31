function UserCard({user}) {
  return (
    <div className="user-card">
      <img src={user.download_url} width={100} height={100} />
      <h3>
        {user.author}
      </h3>
    </div>
  );
}

export default UserCard;
