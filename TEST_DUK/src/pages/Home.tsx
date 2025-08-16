import React from 'react';
import HomeThreads from '../components/Threads/HomeThreads';



const Home: React.FC = () => {
  return (
    <div className="home-container card" style={{ marginTop: 32, marginBottom: 32 }}>
      <HomeThreads />
    </div>
  );
};

export default Home;