import { useEffect, useState } from "react";
import { useParams } from "react-router";

type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  user: {
    name: string;
  };
};

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      try {
        const response = await fetch("http://localhost:5173/api/post/${id}");
        const data = await response.json();
        setPost(data);
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!post) return <p>Post not found</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p><strong>Author:</strong> {post.user.name}</p>
      <p><strong>Created At:</strong> {post.createdAt}</p>
      <hr />
      <p>{post.content}</p>
    </div>
  );
}
