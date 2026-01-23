import { useState, useEffect } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = () => {
    setLoading(true);

    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });

  };
    useEffect(() => {
    fetchPosts();
    }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>React Recall</h1>

      <button onClick={fetchPosts}>
        Refresh
      </button>

      {loading && <p>Loading...</p>}

      {!loading && posts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
      
    </div>
  );
  
}

export default App;
