import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {

  const navigate = useNavigate();
  const [data, setdata] = useState([])

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  // const API_URL = "http://localhost:5000/api/movie";




  useEffect(() => {
    const fetchHome = async () => {
      try {
        const token = localStorage.getItem("token");

        await axios.get(`${API_URL}/api/auth/home`, {
          headers: { Authorization: token },
        });
      } catch (err) {
        navigate("/");
      }
    };

    fetchHome();
    fetchMovie();
  }, []);



  const fetchMovie = async () => {

    const res = await axios.get(`${API_URL}/api/movie`);

    setdata(res.data);

  };







  return (
    <div className="home">
      <div className="home-a">
        <div className='all-movies'><h1>All Movies</h1></div>
        <div className="movie-list">
          {data.map((val, ind) => (
            <Link to={`/moviepage/${val._id}`} key={ind} className="movie-card">
              <div className="movie-card-a">
                <img src={`http://localhost:5000/uploads/${val.image}`} alt="" />
              </div>
              <div className="movie-card-b">
                <h2>{val.title}</h2>
                <div className="movie-card-b-a">
                  <h3>{val.genre}</h3>
                  <p>{val.rating} <i class="bi bi-star-fill"></i></p>
                </div>
              </div>
            </Link>))}
        </div>
      </div>
    </div>
  )
}

export default Home