import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';





const AddMovie = () => {

    const API_URL = import.meta.env.VITE_BACKEND_URL;    

    const token = localStorage.getItem("token");


    // const API_URL = "http://localhost:5000/api/movie";

    const navigate = useNavigate();

    let [data, setdata] = useState({
        title: "",
        genre: "",
        rating: "",
        year: "",
        description: ""
    })

    const [image, setimage] = useState(null)

    let OnHandleChange = (e) => {
        console.log(data);
        setdata(setdata => ({
            ...setdata,
            [e.target.name]: e.target.value

        }))


    }



    const OnHandleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("title", data.title);
        formData.append("genre", data.genre);
        formData.append("rating", data.rating);
        formData.append("year", data.year);
        formData.append("description", data.description);
        formData.append("image", image);

        console.log(formData, "-------------");

        console.log(token, "token");

        // await axios.post(API_URL, formData);

        await axios.post(
            `${API_URL}/api/movie`,
            formData,
            {
                headers: {
                    Authorization: token
                }
            }
        );

        alert("movie Uploaded");
        navigate("/dashboard");
    };




    return (
        <div className="admovie">
            <div className='admovie_'><h2>Add Movie</h2></div>
            <form className="admovie-a">
                <div className="admovie-a-a">
                    <div className="admovie-input-a">
                        <label htmlFor="">Title :</label>
                        <input name='title' onChange={OnHandleChange} type="text" />
                    </div>
                    <div className="admovie-input-a">
                        <label htmlFor="">Genre :</label>
                        <input name='genre' onChange={OnHandleChange} type="text" />
                    </div>
                    <div className="admovie-input-a">
                        <label htmlFor="">Rating (1-10) :</label>
                        <input name='rating' onChange={OnHandleChange} type="number" />
                    </div>
                    <div className="admovie-input-a">
                        <label htmlFor="">Relese Year :</label>
                        <input name='year' onChange={OnHandleChange} type="text" />
                    </div>
                </div>
                <div className="admovie-a-b">
                    <div className="admovie-input-b">
                        <label htmlFor="">Description :</label>
                        <input className='description-input' name='description' onChange={OnHandleChange} type="text" />
                    </div>
                    <div className="admovie-input-b">
                        <label htmlFor="">Image :</label>
                        <input className="image-input" onChange={(e) => setimage(e.target.files[0])} type="file" />
                    </div>
                    <div className='admovie-btn'><button onClick={OnHandleSubmit}>Add</button></div>
                </div>
            </form>
        </div>
    )
}

export default AddMovie