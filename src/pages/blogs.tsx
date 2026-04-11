import { useCallback, useEffect, useState } from "react";
import "../styles/_furni.scss";
import BlogForm from "../components/BlogForm";
import { Link } from "react-router-dom";
import axios from "axios";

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



const POST_PER_PAGES = 10;

const Blogs = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: "", body: "" });
  const [saving, setSaving] = useState<boolean>(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [datas, setDatas] = useState<Post[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [total, setTotal] = useState<number>(0)

  

   const totalPage = Math.ceil(total / POST_PER_PAGES);

  const fetchData = useCallback(async (page: number) => {
    
    const skip = (page - 1) * POST_PER_PAGES;
    try {
      setLoading(true);
      setError(null)

      const response = await axios.get("https://dummyjson.com/posts", {
        params: {
          limit: POST_PER_PAGES,
          skip,
        }
      });
      setDatas(response.data.posts);
      setTotal(response.data.total)
    } catch (err) {
      setError(axios.isAxiosError(err) ? err.message : "Unknown Error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(currentPage)
  }, [currentPage, fetchData])

  const showSuccess = (msg: string) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(null), 2000);
  };


  const goToPage = (page: number) => {
    setCurrentPage(page)
    setEditingId(null)
    setError(null)
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  const goToPrev = () => {
    if(currentPage > 1 ){
      goToPage(currentPage - 1)
    }
  }

  const goToNext = () => {
    if(currentPage < totalPage){
      goToPage(currentPage + 1)
    }
  }

  const getPageNumbers = (): (number | "...")[] => {
    if(totalPage <= 7){
      return Array.from({length: totalPage}, (_, i) => i + 1)
    }
    const pages: (number | "...")[] = [1]

    if(currentPage > 3) pages.push('...')

      const from = Math.max(2, currentPage - 1);
      const to = Math.min(totalPage - 1, currentPage + 1);
      for(let i = from; i <= to; i++){
        pages.push(i)
      };

        if(currentPage < totalPage - 2){ 
          pages.push('...')
        };

          pages.push(totalPage)
    return pages;
  }

  const postSubmit = async (form: NewPost) => {
    if (!form.title.trim() || !form.body.trim()) {
      setError("All fields are required");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const response = await axios.post("https://dummyjson.com/posts/add", {
        title: form.title,
        body: form.body,
        userId: 1,
      });

      const newPost: Post = response.data;

      setDatas((prev) => [{ ...newPost, id: Date.now() }, ...prev]);
      setTotal(prev => prev + 1)
      showSuccess("Blog created successfully!");
      setCurrentPage(1)

      setTimeout(() => {setShowForm(false);}, 1000);

    } catch (err) {
      setError (axios.isAxiosError(err) ? err.message : "Failed to create post") 
    } finally {
      setSubmitting(false);
    }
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

  const postEdit = async (postId: number) => {
    if (!editForm.title.trim() || !editForm.body.trim()) {
      setError("Title and Body cannot be empty");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const response = await axios.put(
        `https://dummyjson.com/posts/${postId}`,
        { title: editForm.title, body: editForm.body },
      );
      const updatedPost: Post = { ...response.data, id: postId };
      setDatas((prev) =>
        prev.map((post) => (post.id === postId ? updatedPost : post)),
      );

      showSuccess("Post Updated!");
      setEditingId(null);
    } catch {
      setDatas((prev) =>
        prev.map((data) =>
          data.id === postId
            ? { ...data, title: editForm.title, body: editForm.body }
            : data,
        ),
      );
      showSuccess("Post Updated!");
      setEditingId(null);
    } finally {
      setSaving(false);
    }
  };

  const postDelete = async (postId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?",
    );
    if (!confirmed) return;

    const deleteFromState = (prev:  Post[]) => {
      const remaining = prev.filter(post => post.id !==postId)
      const newTotalPage =Math.ceil((total -1)/ POST_PER_PAGES);

      if(currentPage > newTotalPage && newTotalPage > 0){
        setCurrentPage(newTotalPage)
      }
      return remaining
    }

    try {
      setDeletingId(postId);
      await axios.delete(`https://dummyjson.com/posts/${postId}`);
      setDatas(deleteFromState);
      setTotal(prev => prev - 1)
      showSuccess("Post deleted");
    } catch {
      setDatas(deleteFromState);
      showSuccess("Post deleted");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="blog">
      <div className="blog-hero">
        <span className="blog_logo">✦ WRITERS BLOCK</span>
        <h2 className="blog_title">The Blog</h2>
        <p className="blog_subtitle">Thoughts, stories and dispatches.</p>
        <button
          className="open_blog_btn"
          onClick={() => {
            setError(null);
            setShowForm(true);
          }}
        >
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

      {loading && <p className="blog_spinner">Loading post.....</p>}
      {error && <p className="blog_error">Error: {error}</p>}

      {!loading && error && !editingId && (
        <div className="blog_error">
          <p>⚠ {error}</p>
          <button className="blog-retry_btn" onClick={() => fetchData(currentPage)}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
        <div className="blog-count_section">
          
          {totalPage > 1 && (
            <p className="blog-count_info">
              Page {currentPage} of {totalPage}
            </p>
          )}
         
        </div>


          <div className="blog_grid">
            {datas.map((data) => (
              <article className="blog_card" key={data.id}>

                {editingId === data.id ? (
                  <div className="blog-edit_form">
                    <h3 className="blog-edit_heading">Editing Post</h3>

                    <div className="blog-edit_field">
                      <label htmlFor={`title-${data.id}`}>Title</label>
                      <input
                        type="text"
                        id={`title-${data.id}`}
                        name="title"
                        value={editForm.title}
                        onChange={editChange}
                      />
                    </div>

                    <div className="blog-edit_field">
                      <label htmlFor={`body-${data.id}`}>Body</label>
                      <textarea
                        rows={8}
                        id={`body-${data.id}`}
                        name="body"
                        value={editForm.body}
                        onChange={editChange}
                      />
                    </div>

                    {error && <p className="blog-error">{error}</p>}

                    <div className="blog-edit_buttons">
                      <button
                        className="save-button"
                        onClick={() => postEdit(data.id)}
                        disabled={saving}
                      >
                        {saving ? "saving ...." : "save"}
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
                    <Link className="blog_card_title" to={`/blog/${data.id}`}>
                      {data.title}
                    </Link>
                    <div className="blog_card-footer">
                      <span>User {data.userId}</span>

                      <div className="blog-card_buttons">
                        <Link
                          to={`/blog/${data.id}`}
                          className="blog_read_more"
                        >
                          read more →
                        </Link>
                        <button
                          onClick={() => editOpen(data)}
                          disabled={deletingId === data.id}
                          className="edit-button"
                        >
                          ✎
                        </button>
                        <button
                          className="delete-button"
                          onClick={() => postDelete(data.id)}
                          disabled={deletingId === data.id}
                        >
                          {deletingId === data.id ? (
                            "Deleting....."
                          ) : (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              height="24px"
                              viewBox="0 -960 960 960"
                              width="24px"
                              fill="#fff"
                            >
                              <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>

          {totalPage > 1 && (
            <div className="blog-pagination">
              <button onClick={goToPrev} disabled={currentPage === 1} className="pagination-button">  ← Prev</button>

              {getPageNumbers().map((page, i) => 
              page === '...' ? ( <span key={`dots-${i}`} className="pagination-dots">...</span>
              ) : (
                <button key={page} className={`pagination-button ${currentPage === page ? 'pagination-button_active' : ''}`} onClick={() => goToPage(page as number)}>{page}</button>
              )
              )}
              <button className="pagination-button" disabled={currentPage === totalPage} onClick={goToNext}>   Next →</button>
            </div>
          )}
          <p className="blog-count">{datas.length} posts</p>
        </>
      )}
    </div>
  );
};

export default Blogs;
