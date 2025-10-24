import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState([]);
  const [post, setPost] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post("https://post-app-deploy-two.vercel.app/posts", { post });
    setPost("");
    setMessage((prev) => [...prev, res.data]);
  };

  useEffect(() => {
    (async () => {
      const res = await axios.get("https://post-app-deploy-two.vercel.app/allpost");
      setMessage(res.data);
    })();
  }, []);

  return (
    <div className="app_container">
      <h1 className="heading">📬 Post Board</h1>

      <form onSubmit={handleSubmit} className="post_form">
        <input
          type="text"
          placeholder="Write your message..."
          value={post}
          onChange={(e) => setPost(e.target.value)}
          className="post_input"
          required
        />
        <button type="submit" className="post_button">
          Submit
        </button>
      </form>

      <div className="card_container">
        {message.map((ele, index) => (
          <div className="post_card" key={index}>
            <p>{ele.post}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
