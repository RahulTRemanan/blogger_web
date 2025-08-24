import React, { useEffect, useState } from "react";
import "../Styles/Mainpage.css";
import Navmain from "./Navmain";
import { Card } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { FaRegComment, FaShareSquare } from "react-icons/fa";

function Mainpage() {
  const [posts, setPosts] = useState([]);
  const [expanded, setExpanded] = useState(() => new Set()); // <-- only tracks expanded cards
  const navigate = useNavigate();

  const getUsername = () => {
    const token = localStorage.getItem("access");
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.username;
    } catch {
      return null;
    }
  };
  const currentUser = getUsername();

  useEffect(() => {
    if (!localStorage.getItem("access")) navigate("/login");
  }, [navigate]);

  const getValidToken = async () => {
    let token = localStorage.getItem("access");
    let refreshToken = localStorage.getItem("refresh");
    if (!token) return null;

    try {
      await axios.post("http://127.0.0.1:8000/token/verify/", { token });
      return token;
    } catch {
      try {
        const res = await axios.post("http://127.0.0.1:8000/token/refresh/", {
          refresh: refreshToken,
        });
        localStorage.setItem("access", res.data.access);
        return res.data.access;
      } catch {
        alert("Session expired");
        navigate("/login");
        return null;
      }
    }
  };

  const fetchPosts = async () => {
    const res = await axios.get("http://127.0.0.1:8000/posts/");
    setPosts(res.data); // don't touch expanded state here
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleEdit = (id) => navigate(`/edit/${id}`);

  const handleLike = async (id) => {
    const token = await getValidToken();
    if (!token) return;
    await axios.post(
      `http://127.0.0.1:8000/posts/${id}/like/`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchPosts(); // expanded set is preserved
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete post?")) return;
    const token = await getValidToken();
    if (!token) return;
    await axios.delete(`http://127.0.0.1:8000/posts/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    // also remove from expanded set so UI stays tidy
    setExpanded((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    fetchPosts();
  };

  // Only toggles clicked card
  const toggleReadMore = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isExpanded = (id) => expanded.has(id);

  return (
    <>
      <Navmain />
      <div className="main-container">
        {posts.map((post) => {
          const expandedNow = isExpanded(post.id);
          const contentPreview =
            post?.content?.length > 150
              ? post.content.substring(0, 150) + "..."
              : post.content;

          return (
            <Card key={post.id} className="post-card">
              {/* Header */}
              <div className="post-header">
                <div className="post-avatar">
                  {post?.author ? post.author[0]?.toUpperCase() : "?"}
                </div>
                <div>
                  <h6 className="author">{post.author}</h6>
                  <small className="date">
                    {new Date(post.created_at).toLocaleDateString()}
                  </small>
                </div>
              </div>

              {/* Body – Title always first, content under it */}
              <div className="post-body">
                <h3 className="post-title">{post.title}</h3>

                <p className={`post-content ${expandedNow ? "open" : "clamped"}`}>
                  {expandedNow ? post.content : contentPreview}
                </p>

                <button
                  className="read-more-btn"
                  onClick={() => toggleReadMore(post.id)}
                >
                  {expandedNow ? "Show Less" : "Read More"}
                </button>
              </div>

              {/* Footer */}
              <div className="post-footer">
                <span onClick={() => handleLike(post.id)}>
                  {post.is_liked ? <AiFillHeart className="liked" /> : <AiOutlineHeart />}
                  {post.likes_count}
                </span>
                <FaRegComment className="icon" />
                <FaShareSquare className="icon" />
              </div>

              {/* Owner controls */}
              {post.author === currentUser && (
                <div className="owner-btns">
                  <button onClick={() => handleEdit(post.id)}>Edit</button>
                  <button onClick={() => handleDelete(post.id)}>Delete</button>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </>
  );
}

export default Mainpage;
