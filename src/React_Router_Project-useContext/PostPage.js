import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import DataContext from "./Context/DataContext";
import api from "./api/posts";

const PostPage = () => {
  const { posts, setPosts, navigate } = useContext(DataContext);
  const { id } = useParams();
  const post = posts.find((post) => post.id.toString() === id);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/posts/${id}`);
      const postslist = posts.filter((post) => post.id !== id);
      setPosts(postslist);
      navigate("/");
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }
  };

  return (
    <main className="postpage">
      <article className="articlepost">
        {post && (
          <>
            <h2>{post.title}</h2>
            <p className="datetimepost">{post.datetime}</p>
            <p className="body">{post.body}</p>
            <Link to={`/edit/${post.id}`}>
              <button className="editbutton">Edit Post</button>
            </Link>
            <button
              className="deletebutton"
              onClick={() => handleDelete(post.id)}
            >
              Delete
            </button>
          </>
        )}
        {!post && (
          <>
            <h2> Post Not Found</h2>
            <p>
              <Link to="/"> visit our home page </Link>
            </p>
          </>
        )}
      </article>
    </main>
  );
};

export default PostPage;
