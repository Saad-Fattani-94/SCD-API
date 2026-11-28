import { useState, useEffect } from 'react';
import { fetchUsers } from '../services/apiService';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';
import UserCard from '../components/UserCard';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  if (loading) return <Loader message="Fetching users..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      <h2 className="mb-4">User Directory App</h2>
      <div className="row">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}