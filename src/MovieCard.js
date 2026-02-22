import React from 'react'
import './moviecard.css'

const MovieCard = ({movie}) => {
  return (
    <div>
      <div className="movie_card" id="bright">
  <div className="info_section">
    <div className="movie_header">
      <img
        className="locandina"
        src={movie.posterURL} alt='picture'
      />
      <h1>{movie.title}</h1>
      <h4>2017, David Ayer</h4>
      <span className="minutes">117 min</span>
      <p className="type">Action, Crime, Fantasy</p>
    </div>
    <div className="movie_desc">
      <p className="text">
        {movie.description}
      </p>
    </div>
    <div className="movie_social">
      <ul>
        <li>
          <i className="material-icons">{movie.rating}</i>
        </li>
        <li>
          <i className="material-icons"></i>
        </li>
        <li>
          <i className="material-icons">chat_bubble</i>
        </li>
      </ul>
    </div>
  </div>
  <div className="blur_back bright_back" />
</div>

    </div>
  )
}

export default MovieCard
