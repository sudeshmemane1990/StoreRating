import { useEffect, useState } from 'react';
import api from '../api/data';

export default function UserDashboard() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    const fetchStores = async () => {
      const { data } = await api.get('/stores');
      setStores(data);
    };
    fetchStores();
  }, []);

  const submitRating = async (storeId, value) => {
    await api.post('/ratings', { storeId, value });
    alert('Rating submitted!');
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
           <h2>Stores</h2>
          <p>Welcome to the user dashboard! Here you can browse stores and submit ratings.</p>
        </div>
      
     
      {stores.map((store) => (
        <div  key={store._id} className="col-12 col-md-6 col-lg-3">
          <h3>{store.name}</h3>
          <p>{store.address}</p>
          <p>Average Rating: {store.ratings?.length ? 
            (store.ratings.reduce((a, r) => a + r.value, 0) / store.ratings.length).toFixed(1) : 'No ratings yet'}</p>
          <button onClick={() => submitRating(store._id, 5)}>Rate 5</button>
        </div>
      ))}
    </div>
    </div>
  );
}
