import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(
      "https://chaymaa-labied.students-laplateforme.io/wordpress/?rest_route=/wp/v2/posts",
    )
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <h1>Blog WordPress Headless</h1>

      {posts.map((post) => (
        <div className="post" key={post.id}>
          <h2>{post.title.rendered}</h2>
          <div
            dangerouslySetInnerHTML={{
              __html: post.excerpt.rendered,
            }}
          />
          <p>{post.date}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
