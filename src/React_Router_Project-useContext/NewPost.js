import api from "./api/posts";
import { useContext } from "react";
import DataContext from "./Context/DataContext";
import { format } from "date-fns";

const NewPost = () => {
  const {
    posts,
    setPosts,
    postTitle,
    setPostTitle,
    postBody,
    setPostBody,
    navigate,
  } = useContext(DataContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const id = posts.length ? posts[posts.length - 1].id + 1 : 1;
    const datetime = format(new Date(), "MMMM dd, yyyy pp");
    const newPost = { id, title: postTitle, datetime, body: postBody };
    try {
      const response = await api.post("/posts", newPost);
      const allPosts = [...posts, response.data];
      setPosts(allPosts);
      setPostTitle("");
      setPostBody("");
      navigate("/");
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }
  };

  return (
    <main className="newpost">
      <h1>NewPost</h1>
      <form className="newpostform" onSubmit={handleSubmit}>
        <label htmlFor="posttitle">Title:</label>
        <input
          id="posttitle"
          type="text"
          required
          value={postTitle}
          onChange={(e) => setPostTitle(e.target.value)}
        />
        <label htmlFor="postbody">Body:</label>
        <textarea
          id="postbody"
          required
          value={postBody}
          onChange={(e) => setPostBody(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </main>
  );
};

export default NewPost;
