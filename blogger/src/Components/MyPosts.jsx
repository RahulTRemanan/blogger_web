import React, { useEffect, useState } from "react";
import "../Styles/Mainpage.css";
import Navmain from "./Navmain";
import { Button, Card } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Mypage() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  // decode logged-in username
  const getUsername = () => {
    const token = localStorage.getItem("access");
    if (!token) return null;
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.username;
  };
  const currentUser = getUsername();

  useEffect(() => {
    if (!localStorage.getItem("access")) {
      navigate("/login");
    }
  }, []);

  const getValidToken = async () => {
    const token = localStorage.getItem("access");
    const refresh = localStorage.getItem("refresh");
    if (!token) return null;
    try {
      await axios.post("http://127.0.0.1:8000/token/verify/", { token });
      return token;
    } catch {
      try {
        const res = await axios.post("http://127.0.0.1:8000/token/refresh/", { refresh });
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
    // ONLY my posts
    const onlyMine = res.data.filter((p) => p.author === currentUser);
    setPosts(onlyMine);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleEdit = (id) => navigate(`/edit/${id}`);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete post?")) return;
    const token = await getValidToken();
    await axios.delete(`http://127.0.0.1:8000/posts/${id}/`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchPosts();
  };

  return (
    <>
      <Navmain />
      <div className="main-container">
        <h2 className="fw-bold mb-4">My Posts</h2>
        {posts.length === 0 && (
          <p>You haven't created any posts yet.</p>
        )}

        {posts.map((post) => (
          <Card key={post.id} className="mb-3 card-main">
            <Card.Body>
              <Card.Title className="post-title">{post.title}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">
                Created on {new Date(post.created_at).toLocaleDateString()}
              </Card.Subtitle>
              <Card.Text className="excerpt">
                {post.content.substring(0, 100)}...
              </Card.Text>

              <div className="post-footer">
                <Button className="read_more">Read More</Button>

                {/* show edit/delete for the owner */}
                <Button className="edit-post" onClick={() => handleEdit(post.id)}>Edit</Button>
                <Button className="delete-post" onClick={() => handleDelete(post.id)}>Delete</Button>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>
    </>
  );
}

export default Mypage;
