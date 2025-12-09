import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';
import CreatorCard from '../components/CreatorCard';

function ShowCreators() {
  const [creators, setCreators] = useState([]);

  useEffect(() => {
    const fetchCreators = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select('*');

      if (error) {
        console.error('Error fetching creators:', error);
      } else {
        setCreators(data || []);
      }
    };

    fetchCreators();
  }, []);

  return (
    <div className="show-creators">
      <div className="header-section">
        <h1>All Content Creators</h1>
        <Link to="/creators/add" role="button" className="add-creator-button">
          Add New Creator
        </Link>
      </div>
      {creators.length === 0 ? (
        <p>No content creators found. Add one to get started!</p>
      ) : (
        <div className="creators-grid">
          {creators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ShowCreators;

