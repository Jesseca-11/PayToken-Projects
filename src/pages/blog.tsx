import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../styles/_furni.scss";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};



const Blog = () => {
  const { id } = useParams<{ id: string }>();
  const [posts, setPosts] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: "", body: "" });
  const [saving, setSaving] = useState<boolean>(false);

  const fetchPost = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`https://dummyjson.com/posts/${id}`);
      setPosts(response.data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.status === 404 ? "Post not found" : err.message);
      } else {
        setError("Failed to load post");
      }
    } finally {
      setLoading(false);
    }
  };

 

  useEffect(() => {
    if (!id) {
      setError("No post Id found");
      setLoading(false);
      return;
    }

    fetchPost();
  }, [id]);

  const upDateLocalStorage = (updatedPosts: Post[]) => {
    localStorage.setItem("blog-posts", JSON.stringify(updatedPosts));
  };

  const editOpen = (post: Post) => {
    setEditingId(post.id);

    setEditForm({ title: post.title, body: post.body });
    setError(null);
  };
  const editChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = async (postId: number) => {
    if (!editForm.title.trim() && !editForm.body.trim()) {
      setError("Title and Body field cannot be empty");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const response = await axios.put(
        `https://dummyjson.com/posts/${postId}`,
        {
          title: editForm.title,
          body: editForm.body,
        },
      );
      const newUpdatedPosts: Post = { ...response.data, id: postId };

      const newPostData: Post = { ...newUpdatedPosts, id: postId };
      setPosts(newPostData);

      const saved = localStorage.getItem("blog-posts");
      if (saved) {
        const allPosts: Post[] = JSON.parse(saved);

        const upDatedAll = allPosts.map((post) =>
          post.id === postId ? newPostData : post,
        );
        upDateLocalStorage(upDatedAll);
      }
      setEditingId(null);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.message);
      } else {
        setError("Failed to save changes");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="blog-post-page">
      <Link to="/blog" className="blog-post-page_back">
        ← back to all posts
      </Link>

      {loading && (
        <div className="blog_spinner">
          <span>Loading post......</span>
        </div>
      )}

      {!loading && error && <p className="error_blog">{error}</p>}

      {!loading && !error && posts && (
        <article className="blog-post">
          <div className="blog-post_actions">
            <span className="blog-post_num">Post #{posts.id}</span>
            <div className="blog-post_btns">
              <button className="blog-button" onClick={() => editOpen(posts)}>
                
                ✎ Edit
              </button>
            </div>
          </div>

          {editingId ? (
            <div className="blog-edit_form">
              <h2 className="blog-edit_heading">Edit Blog</h2>
              <div className="blog-edit_field">
                <label htmlFor="edit-title">Title</label>
                <input
                  type="text"
                  id="edit-title"
                  name="title"
                  value={editForm.title}
                  onChange={editChange}
                />
              </div>
              <div className="blog-edit_field">
                <label htmlFor="edit-body">Body</label>
                <textarea
                  rows={8}
                  id="edit-body"
                  name="body"
                  value={editForm.body}
                  onChange={editChange}
                />
              </div>
              {error && <p className="error-blog">{error}</p>}

              <div className="blog-edit_buttons">
                <button
                  className="save-button"
                  onClick={() => saveEdit(posts.id)}
                  disabled={saving}
                >
                  {saving ? "saving....." : "save changes"}
                </button>
                <button
                  className="cancel-button"
                  onClick={() => {
                    setEditingId(null);
                    setError(null);
                  }}
                  disabled={saving}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="blog-post_title">{posts.title}</h1>
              <p className="blog-post_user">
                Writter by <strong> User {posts.userId}</strong>
              </p>
              <hr className="blog-post_divider" />
              <p className="blog-post_body">{posts.body}</p>
            </>
          )}
        </article>
      )}
    </div>
  );
};

export default Blog;
