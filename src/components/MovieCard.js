import { useAuth } from "../hooks/AuthContext";

function MovieCard({ movie, onLike }) {
  const { user } = useAuth();

  const isLiked = Boolean(
    user?._id &&
    Array.isArray(movie.likes) &&
    movie.likes.some(
      (id) => id && id.toString() === user._id
    )
  );

  return (
    <div className="movie-card">
      <div className="movie-header">
        <h3>{movie.title}</h3>
        <span className="likes">❤️ {movie.likeCount || 0}</span>
      </div>

      <p className="genre">{movie.genre}</p>

      <button
        onClick={() => onLike(movie._id)}
        disabled={isLiked}
        className={isLiked ? "liked-button" : "like-button"}
      >
        {isLiked ? "Already Liked" : "Like"}
      </button>
    </div>
  );
}

export default MovieCard;
