import { useEffect, useState } from 'react';
import api from '../api/data';

export default function StoreOwnerDashboard({ storeId }) {
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    const fetchRatings = async () => {
      const { data } = await api.get(`/ratings/${storeId}`);
      setRatings(data);
    };
    fetchRatings();
  }, [storeId]);

  const avgRating = ratings.length ? (ratings.reduce((a, r) => a + r.value, 0) / ratings.length).toFixed(1) : 'No ratings yet';

  return (
    <div>
      <h2>Store Owner Dashboard</h2>
      <p>Average Rating: {avgRating}</p>
      <h3>User Ratings</h3>
      {ratings.map((r) => (
        <p key={r._id}>{r.user.name} - {r.value}</p>
      ))}
    </div>
  );
}
