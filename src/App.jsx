// App.jsx
import React from "react";

import "./index.css";

const movie = {
  title: "Cars",
  year: "2010",
  rating: "8.8",
  image: "https://variety.com/wp-content/uploads/2016/06/cars.jpg?w=1000&h=563&crop=1"
};

function App() {
    const movieData = movie;
    return (
 
   <div className="app">
        <img src={movieData.image}/>
        <div className="data">
          <h1>{movieData.title}</h1>
          <p>Release Date: {movieData.year}</p>
          <p>Rating: {movieData.rating}</p>
      </div>
    </div>

);
}

export default App;
