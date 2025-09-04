import React from 'react';
import "./movicard.css"
import Stars from './Stars.jsx';
const MovieCard = ({ movie }) => {
  return (
    <div>
      <div className="movie_card" id="bright">
        <div className="info_section">
          <div className="movie_header">
            <img 
              className="locandina" 
              src={movie.main_img}
              alt={movie.title} 
            />
            <h1>{movie.title}</h1>
            <Stars
              count={5}
              value={movie.rate}
              edit={false}
              size={24}
              activeColor="#ffd700"
              ariaLabel={`rating for ${movie.title}`}
            /> <br/>
            <span className="minutes">{movie.duration}</span>
            <p className="type">{movie.genre}</p>
          </div>

          <div className="movie_desc">
            <p className="text">
              {movie.description}
            </p>
          </div>

          <div className="blur_back bright_back"></div>
        </div>
      </div>
    </div>
  );
};



export default MovieCard;