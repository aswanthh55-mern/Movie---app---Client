import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const MoviePage = () => {



    const API_URL = import.meta.env.VITE_BACKEND_URL;    


  const { id } = useParams(); 
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log(id);


  
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/api/movie/singlemovie/${id}`);
        setMovie(res.data);
      } catch (err) {
        console.error(err);
        setMovie(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (!movie) return <h2>Movie not found</h2>;


  return (
    <div className="singlemovie">
      <img src={`http://localhost:5000/uploads/${movie.image}`} alt="" />
      <div className="movie-content">
      <h1 className="single-title">{movie.title}</h1>
      <p className="single-year"> {movie.year}</p>
      <p className="single-genre">Genre : {movie.genre}</p>
      <p className="single-rating">Rating : {movie.rating} <i class="bi bi-star-fill"></i></p>
      <p className="single-description">{movie.description}</p>
      </div>
    </div>
  );
};

export default MoviePage;