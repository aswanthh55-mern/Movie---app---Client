import React, { useEffect, useState } from 'react'
import axios from "axios";


const Dashboard = () => {

    const API_URL = import.meta.env.VITE_BACKEND_URL;

    const token = localStorage.getItem("token");

    // const API_URL = "http://localhost:5000/api/movie/byuser";


    const [data, setdata] = useState([])
    const [index, setindex] = useState(null)
    const [edit, setedit] = useState(false)
    let [editinput, seteditinput] = useState({
        title: "",
        genre: "",
        rating: "",
        year: "",
        description: ""
    })


    let OnHandleChange = (e) => {

        seteditinput(prev => ({
            ...prev,
            [e.target.name]: e.target.value

        }))

    }

    const updateUser = async () => {


        await axios.put(`${API_URL}/api/movie/update/${index}`, editinput);

        setedit(false);
        setindex(null);
        fetchMovie();
    }



    const fetchMovie = async () => {
        console.log("inside fetchMovie");


        const res = await axios.get(`${API_URL}/api/movie/byuser`, {
            headers: {
                Authorization: token
            }
        });

        setdata(res.data);
    };




    useEffect(() => {
        fetchMovie();
    }, []);


    let deleteMovie = async (id) => {
        await axios.delete(`${API_URL}/api/movie/${id}`);
        fetchMovie();
    };


    let OnHandleEdit = (id) => {
        setedit(true)
        let res = [...data]

        let res2 = res.filter((val) => id == val._id)
        seteditinput({
            title: res2[0].title,
            genre: res2[0].genre,
            rating: res2[0].rating,
            year: res2[0].year,
            description: res2[0].description
        })
        console.log(res2[0].title);

        setindex(id)

    }





    return (


        <div className="dashboard">
            {edit == false &&
                <div className='dashboard-main'>
                     <h2 className='dash-h'>Dashboard</h2>
                    <div className="dash-a">
                        <a href='/addmovie'>Add Movies+</a>
                    </div>
                    <div className="dash-b">
                        <div className="dash-b-a">
                            <div className="dash-table">
                                <div className="movie-title"><h3>Title</h3></div>
                                <div className="movie-description"><h3>Description</h3></div>
                                <div className="movie-genre"><h3>Genre</h3></div>
                                <div className="movie-genre"><h3>Year</h3></div>
                                <div className="movie-rating"><h3>Rating</h3></div>
                            </div>
                            <div className="dash-b-b">
                                {data.map((val, ind) => (
                                    <div className="dash-table">
                                        <div className="movie-title"><p>{val.title}</p></div>
                                        <div className="movie-description"><p>{val.description}</p></div>
                                        <div className="movie-genre"><p>{val.genre}</p></div>
                                        <div className="movie-genre"><p>{val.year}</p></div>
                                        <div className="movie-rating"><p>{val.rating}</p><div><button onClick={() => OnHandleEdit(val._id)} className='movie-edit'><i class="bi bi-pen"></i></button><button onClick={() => deleteMovie(val._id)} className='movie-delete'><i class="bi bi-trash3"></i></button></div></div>
                                    </div>))}
                            </div>
                        </div>
                    </div>
                </div>
            }
            {index && <form className="editmovie">
                <div className="admovie-a-a">
                    <div className="admovie-input-a">
                        <label htmlFor="">Title :</label>
                        <input name='title' value={editinput.title} onChange={OnHandleChange} type="text" />
                    </div>
                    <div className="admovie-input-a">
                        <label htmlFor="">Genre :</label>
                        <input name='genre' value={editinput.genre} onChange={OnHandleChange} type="text" />
                    </div>
                    <div className="admovie-input-a">
                        <label htmlFor="">Rating (1-10) :</label>
                        <input name='rating' value={editinput.rating} onChange={OnHandleChange} type="number" />
                    </div>
                    <div className="admovie-input-a">
                        <label htmlFor="">Relese Year :</label>
                        <input name='year' value={editinput.year} onChange={OnHandleChange} type="text" />
                    </div>
                </div>
                <div className="admovie-a-b">
                    <div className="admovie-input-b">
                        <label htmlFor="">Description :</label>
                        <input className='description-input' name='description' value={editinput.description} onChange={OnHandleChange} type="text" />
                    </div>
                    <div className='admovie-btn'><button type='button' onClick={updateUser}>Edit</button></div>
                </div>
            </form>
            }
        </div>
    )
}

export default Dashboard