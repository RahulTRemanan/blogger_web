import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../Styles/EditPost.css";

function EditPost() {
  const { id } = useParams(); // post id from url
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Fetch current post data
  useEffect(() => {
    const fetchOne = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/posts/${id}/`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch {
        alert("Unable to fetch post");
      }
    };
    fetchOne();
  }, [id]);

  // Submit edited data
  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("access");
    try {
      await axios.put(
        `http://127.0.0.1:8000/posts/${id}/`,
        { title, content },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Post updated successfully!");
      navigate("/myposts");
    } catch (err) {
      console.error(err);
      alert("Update failed.");
    }
  };

  return (
    <div className="edit-post-wrapper">
      <div className="edit-post-card">
        <h2 className="form-title">Edit Post</h2>
        <form onSubmit={handleUpdate}>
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
            rows={7}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button className="submit-btn" type="submit">
            Update Post
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditPost;
