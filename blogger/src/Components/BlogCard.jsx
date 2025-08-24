import { Card, Button } from "react-bootstrap";
import { BsHeartFill } from "react-icons/bs";
import axios from "axios";

export default function BlogCard({ post, refreshPosts }) {
  const handleLike = async () => {
    try {
      const token = localStorage.getItem("access");
      await axios.post(
        `http://localhost:8000/api/posts/${post.id}/like/`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      refreshPosts();
    } catch (err) {
      alert("Login required to like");
    }
  };

  return (
    <Card className="mb-4 blog-card">
      <Card.Body>
        <Card.Title className="fs-3 fw-bold">{post.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          Author: {post.author} - {post.created_at}
        </Card.Subtitle>
        <Card.Text>{post.content.slice(0, 80)}...</Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <div className="text-primary like-btn" onClick={handleLike}>
            <BsHeartFill /> <span className="ms-1">{post.likes_count} Likes</span>
          </div>
          <Button variant="primary">Read More</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
