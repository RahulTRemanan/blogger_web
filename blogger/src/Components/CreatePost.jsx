import { useState } from "react";
import axios from "axios";
import "../Styles/CreatePost.css";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("access");

    try {
      await axios.post(
        "http://localhost:8000/posts/",
        { title, content },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Post created!");
      setTitle("");
      setContent("");
    } catch (err) {
      alert("Error: make sure you're logged in!");
    }
  };

  return (
    <div className="create-post-wrapper">
      <div className="create-post-card">
        <h2 className="form-title">New Post</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Content"
            className="form-textarea"
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button className="submit-btn" type="submit">
            Create Post
          </button>
        </form>
      </div>
    </div>
  );
}
