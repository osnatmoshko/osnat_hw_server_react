import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserDetails.css';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

interface UserDetailsProps {
  userId: number | null;
}

const UserDetails: React.FC<UserDetailsProps> = ({ userId }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!userId) {
      setUser(null);
      setError('');
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError('');
        setUser(null);
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
        setUser(response.data);
      } catch (err) {
        setError('שגיאה בטעינת פרטי המשתמש. אנא נסה שוב מאוחר יותר.');
        console.error('Error fetching user:', err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (!userId) {
    return (
      <div className="user-details-placeholder">
        <p>לחץ על "הצג פרטי משתמש" כדי לראות פרטים</p>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">טוען פרטי משתמש...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!user) {
    return <div className="error">לא נמצאו פרטי משתמש</div>;
  }

  return (
    <div className="user-details">
      <h3>פרטי משתמש #{userId}</h3>
      <div className="user-info">
        <div className="info-section">
          <h4>מידע אישי</h4>
          <p><strong>שם:</strong> {user.name}</p>
          <p><strong>שם משתמש:</strong> {user.username}</p>
          <p><strong>אימייל:</strong> {user.email}</p>
          <p><strong>טלפון:</strong> {user.phone}</p>
          <p><strong>אתר:</strong> {user.website}</p>
        </div>

        <div className="info-section">
          <h4>כתובת</h4>
          <p><strong>רחוב:</strong> {user.address.street} {user.address.suite}</p>
          <p><strong>עיר:</strong> {user.address.city}</p>
          <p><strong>מיקוד:</strong> {user.address.zipcode}</p>
        </div>

        <div className="info-section">
          <h4>חברה</h4>
          <p><strong>שם החברה:</strong> {user.company.name}</p>
          <p><strong>סלוגן:</strong> {user.company.catchPhrase}</p>
          <p><strong>תחום:</strong> {user.company.bs}</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;