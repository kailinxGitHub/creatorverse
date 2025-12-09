import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

function ViewCreator() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreator = async () => {
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching creator:', error);
        setLoading(false);
      } else {
        setCreator(data);
        setLoading(false);
      }
    };

    fetchCreator();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this creator?')) {
      const { error } = await supabase
        .from('creators')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting creator:', error);
      } else {
        navigate('/creators');
      }
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!creator) {
    return <div>Creator not found</div>;
  }

  return (
    <div className="view-creator">
      <article className="creator-details">
        {creator.imageURL ? (
          <img src={creator.imageURL} alt={creator.name} className="creator-image-large" />
        ) : (
          <div className="creator-image-placeholder" style={{
            width: '100%',
            maxWidth: '400px',
            height: '300px',
            backgroundColor: '#e0e0e0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#999',
            fontSize: '1.1rem',
            margin: '0 auto 2rem',
            borderRadius: '8px'
          }}>
            No Image Available
          </div>
        )}
        <header>
          <h1>{creator.name}</h1>
        </header>
        <p className="creator-description">{creator.description}</p>
        {creator.url && (
          <a 
            href={creator.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="creator-link"
            role="button"
          >
            Visit Channel
          </a>
        )}
        <footer className="actions">
          <Link to={`/creators/${id}/edit`} role="button">
            Edit Creator
          </Link>
          <button onClick={handleDelete} className="delete-button">
            Delete Creator
          </button>
        </footer>
        <nav>
          <Link to="/creators" className="back-link">
            ← Back to All Creators
          </Link>
        </nav>
      </article>
    </div>
  );
}

export default ViewCreator;

