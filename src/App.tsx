import React, { useState } from 'react';
import PostList from './components/PostList/PostList';
import UserDetails from './components/UserDetails/UserDetails';

const App: React.FC = () => {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const handleUserSelect = (userId: number) => {
    setSelectedUserId(userId);
  };

  return (
    <div style={{ 
      backgroundColor: '#ecf0f1', 
      minHeight: '100vh', 
      padding: '20px',
      display: 'flex',
      gap: '30px',
      justifyContent: 'center'
    }}>
      <div style={{ flex: '1', maxWidth: '800px' }}>
        <PostList onUserSelect={handleUserSelect} />
      </div>
      
      <div style={{ width: '400px' }}>
        <UserDetails userId={selectedUserId} />
      </div>
    </div>
  );
};

export default App;