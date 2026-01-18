
import  { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import "../styles/dashboard.css";
import { useAuth } from "../hooks/AuthContext.js";

function Dashboard() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(false);
  // Fetch user movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await API.get("/movies/my");
        setMovies(res.data.movies);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMovies();
  }, []);

  // Add movie
  const addMovie = async (e) => {
    e.preventDefault();
    if (!title.trim() || !genre.trim()) return;
    
    setLoading(true);
    try {
      await API.post("/movies/add", { title, genre });
      setTitle("");
      setGenre("");

      const res = await API.get("/movies/my");
      setMovies(res.data.movies);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Like movie
  const likeMovie = async (id) => {
    try {
      await API.post(`/movies/like/${id}`);
      alert("Movie Liked ❤️");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />
      
      <div className="dashboard">
        <div className="dashboard-header">
          <h2>My Dashboard</h2>
        </div>

        {/* Add Movie Section */}
        <div className="section">
          <h3>Add New Movie</h3>
          <form onSubmit={addMovie} className="form-group">
            <input
              type="text"
              placeholder="Movie title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
              required
            />
            <input
              type="text"
              placeholder="Genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="form-input"
              required
            />
            <button 
              type="submit" 
              className="add-button"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Movie"}
            </button>
          </form>
        </div>

        {/* Movies List Section */}
        {
          movies.length &&  <div className="section">
          <h3>My Movies ({movies.length})</h3>
          
          {movies.length === 0 ? (
            <div className="empty-state">
              No movies added yet. Add your first movie above!
            </div>
          ) : (
            <div className="movies-list">
              {movies.map((movie) => (
                <div key={movie._id} className="movie-card">
                  <div className="movie-title">{movie.title}</div>
                  <div className="movie-genre">{movie.genre}</div>
                  < div
                    className="like-button"
                  >
                   { movie.likeCount}  ❤️ Like Movie 
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        }
      </div>
    </>
  );
}

export default Dashboard;

