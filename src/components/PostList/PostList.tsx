import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PostList.css';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface PostListProps {
  onUserSelect: (userId: number) => void;
}

const PostList: React.FC<PostListProps> = ({ onUserSelect }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        setPosts(response.data);
      } catch (err) {
        setError('שגיאה בטעינת ההודעות. אנא נסה שוב מאוחר יותר.');
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return <div className="loading">טוען הודעות...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="post-list">
      <h2>רשימת הודעות למנהל מערכת</h2>
      <div className="posts-container">
        {posts.map((post) => (
          <div key={post.id} className="post-item">
            <div className="post-header">
              <h3>הודעה #{post.id}</h3>
              <button 
                className="user-details-btn"
                onClick={() => onUserSelect(post.userId)}
              >
                הצג פרטי משתמש #{post.userId}
              </button>
            </div>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
            <div className="post-footer">
              <span>משתמש: {post.userId}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;