import { useEffect, useState } from 'react';
import api from '../api/data';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const users = await api.get('/users');
      const stores = await api.get('/stores');
      const ratings = await api.get('/ratings');
      setStats({ users: users.data.length, stores: stores.data.length, ratings: ratings.data.length });
    };
    fetchStats();
  }, []);

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <h1>Admin Dashboard</h1>
          <p>Welcome to the admin dashboard! Here you can see an overview of the platform's usage and manage users and stores.</p>
        </div>
      </div>
  
      <div className="row">
        <div className="col-12 col-md-6">
          <div className="card mb-4">
            <p><strong>Total Users:</strong> {stats.users}</p>
          </div>
        </div>
        <div className="col-12 col-md-6">
          <div className="card mb-4">
           <p><strong>Total Stores:</strong> {stats.stores}</p>
          </div>
        </div>
        <div className="col-12 col-md-6">
          <div className="card mb-4">
           <p><strong>Total Ratings:</strong> {stats.ratings}</p>
          </div>
        </div>

        <div className="col-12">
           <h3>Users</h3>
          <table border="1" cellPadding="8" style={{ marginBottom: '20px' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.address}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-12">
            <h3>Stores</h3>
            <table border="1" cellPadding="8">
              <thead>
                <tr>
                  <th>Name</th><th>Email</th><th>Address</th><th>Average Rating</th>
                </tr>
              </thead>
              <tbody>
                {stores.map(s => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.address}</td>
                    <td>
                      {s.ratings?.length
                        ? (s.ratings.reduce((a, r) => a + r.value, 0) / s.ratings.length).toFixed(1)
                        : 'No ratings yet'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
      
      

     

      
    </div>
    </div>
  );
}
