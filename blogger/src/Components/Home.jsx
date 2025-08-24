import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";
import axios from "axios";

export default function Home() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:8000/posts/");
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container py-4">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} refreshPosts={fetchPosts} />
      ))}
    </div>
  );
}
