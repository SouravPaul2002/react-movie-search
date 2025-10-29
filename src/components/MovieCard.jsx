import '../css/MovieCard.css';
function MovieCard({ movie }) {

    function onClickFavouriteMovie(){
        alert("Clicked!!")
    }

    return <>
        <div className='movie-card'>
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favourite-btn" onClick={onClickFavouriteMovie}>❤︎</button>
                </div>
            </div>
            <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <p className="movie-info">{movie.info}</p>
                <p className="movie-release-date">{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    </>
}

export default MovieCard