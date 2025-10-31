export async function getPosts() {
  try {
    const res = await fetch("https://picsum.photos/v2/list?page=2&limit=12");
    return res.json();
  } catch (err) {
    console.error("Error fetching posts:", err);
    return [];
  }
}
