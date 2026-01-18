import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import "../styles/recommendations.css";

function Recommendations() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await API.get("/movies/recommendations");
        setMovies(res.data.movies || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  const likeMovie = async (id) => {
    try {
      await API.post(`/movies/like/${id}`);

      const res = await API.get("/movies/recommendations");
      setMovies(res.data.movies || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredMovies = movies
    .filter((movie) =>
      movie.genre.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => (b.likeCount || 0) - (a.likeCount || 0));

  return (
    <>
      <Navbar />

      <div className="recommendations">
        <div className="recommendations-header">
          <h2>Recommended Movies 🎯</h2>

          <input
            type="text"
            placeholder="Search by genre (e.g. Action)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        {loading ? (
          <div className="loading-state">Loading recommendations...</div>
        ) : filteredMovies.length === 0 ? (
          <div className="empty-state">
            No recommendations found for this genre
          </div>
        ) : (
          <div className="movies-grid">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie._id}
                movie={movie}
                onLike={likeMovie}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Recommendations;
