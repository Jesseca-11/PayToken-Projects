import { useEffect, useState } from "react";
import "../styles/_furni.scss";
import BlogForm from "../components/BlogForm";
import { Link } from "react-router-dom";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type NewPost = {
  title: string;
  body: string;
};

const Blogs = () => {
  const [form, setForm] = useState<NewPost>({ title: "", body: "" });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [datas, setDatas] = useState<Post[]>(() => {
    const saved = localStorage.getItem("blog-posts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (datas.length > 0) {
      localStorage.setItem("blog-posts", JSON.stringify(datas));
    }
  }, [datas]);

  useEffect(() => {
    const saved = localStorage.getItem("blog-posts");
    if (saved) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://dummyjson.com/posts");

        if (!response.ok) {
          throw new Error(`HTTP Error  ${response.status}`);
        }
        const data = await response.json();
        setDatas(data.posts);
      } catch (err) {
        setError(err instanceof Error ? err.message : "unknown error");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchData();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const postSubmit = async (form: NewPost) => {
    if (!form.title.trim() || !form.body.trim()) {
      setSuccess(null);
      setError("All fields are required");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const response = await fetch("https://dummyjson.com/posts/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: form.title, body: form.body, userId: 1 }),
      });
      console.log(response);
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const newPost: Post = await response.json();

      setDatas((prev) => [{ ...newPost, id: Date.now() }, ...prev]);

      setForm({ title: "", body: "" });
      setSuccess("Blog created successfully!");

      setTimeout(() => {
        setSuccess(null);
        setShowForm(false);
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create post");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="blog">
      <span>WRITERS BLOCK</span>
      <div className="blog-nav">
        <h2>The Blog</h2>
        <button className="open-blog btn" onClick={() => setShowForm(true)}>
          + New Blog
        </button>
      </div>

      {showForm && (
        <BlogForm
          onSubmit={postSubmit}
          submitting={submitting}
          success={success}
          error={error}
          onClose={() => setShowForm(false)}
        />
      )}

      {loading && <p>Loading.....</p>}
      {error && <p>Error: {error}</p>}

      {!loading &&
        !error &&
        datas.map((post) => (
          <div className="blog-post" key={post.id}>
            <h3>
              <Link to="33">{post.title}</Link>
            </h3>
            <p>{post.body}</p>
            <p className="userId">User: {post.userId}</p>
          </div>
        ))}
    </div>
  );
};

export default Blogs;
