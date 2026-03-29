import React, { useState } from "react";

type NewPost = {
  title: string;
  body: string;
};

type BlogtFormProps = {
  onSubmit: (form: NewPost) => Promise<void>;
  submitting: boolean;
  error: string | null;
  success: string | null;
  onClose: () => void;
};

const BlogForm = ({
  onSubmit,
  onClose,
  submitting,
  success,
  error,
}: BlogtFormProps) => {
  const [form, setForm] = useState<NewPost>({ title: "", body: "" });

  const postChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitPost = async (e: React.SubmitEvent) => {
    e.preventDefault();
     await onSubmit(form);
    setForm({ title: "", body: "" });
  };

  return (
    <div className="blog-container" onClick={onClose}>
      <div  className="blog-form" onClick={(e) => e.stopPropagation()}>
        <div className="blog-form-header" >
          <h2>Create New Blog</h2>
          <button className="close-create-blog" onClick={onClose}>
            X Close
          </button>
        </div>

        <form onSubmit={submitPost}>
          <div className="form-field">
            <label>Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={form.title}
              onChange={postChange}
              placeholder="Enter blog title"
            />
          </div>

          <div className="form-field">
            <label htmlFor="body">Body</label>
            <textarea
              name="body"
              id="body"
              value={form.body}
              onChange={postChange}
              placeholder="write your blog here"
              rows={10}
            ></textarea>
          </div>

          {success && <p className="success-msg" >{success}</p>}
          {error && <p className="error-msg">Error: {error}</p>}

          <div className="form-button">
            <button type="submit" disabled={submitting} className="submit-btn">
              {submitting ? "Publishing..." : "Publish blog →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogForm;
