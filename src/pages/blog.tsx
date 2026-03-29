import { useParams } from "react-router-dom";

const Blog = () => {
  const param = useParams();
  const { blog } = param;

  console.log(blog);

  fetch(`https://getblog.com/${blog}`);

  return <div>This is a single blog post</div>;
};

export default Blog;
