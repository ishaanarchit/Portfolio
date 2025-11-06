import "./PageStyles.css";

const Blogs = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Blogs</h1>
        <p className="page-subtitle">Thoughts and Writings</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>✍️ Blog Posts</h2>
          <p>
            Content for Blogs section coming soon. Share your blog posts, technical articles,
            and thought pieces here.
          </p>
          <ul className="placeholder-list">
            <li>Blog post title and summary</li>
            <li>Publication date</li>
            <li>Tags and categories</li>
            <li>Read time estimate</li>
            <li>Link to full article</li>
            <li>Featured image/thumbnail</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
