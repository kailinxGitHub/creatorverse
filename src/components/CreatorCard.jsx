import { Link } from 'react-router-dom';

function CreatorCard({ creator }) {
  return (
    <article className="creator-card">
      {creator.imageURL ? (
        <img src={creator.imageURL} alt={creator.name} className="creator-image" />
      ) : (
        <div className="creator-image-placeholder" style={{
          width: '100%',
          height: '200px',
          backgroundColor: '#e0e0e0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#999',
          fontSize: '0.9rem'
        }}>
          No Image
        </div>
      )}
      <div className="creator-info">
        <header>
          <h2>{creator.name}</h2>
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
        <footer className="card-actions">
          <Link to={`/creators/${creator.id}`} role="button" className="secondary">
            View Details
          </Link>
          <Link to={`/creators/${creator.id}/edit`} role="button" className="secondary">
            Edit
          </Link>
        </footer>
      </div>
    </article>
  );
}

export default CreatorCard;

