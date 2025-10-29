import MovieCard from "../components/MovieCard"
import { useEffect, useState } from "react"
import '../css/Home.css';
import { getPopularMovies, searchMovies } from "../services/api"


function Home() {

    const [SearchQuery, setSearchQuery] = useState("")

    const [Movies, SetMovies] = useState([])
    const [Error, SetError] = useState(null)
    const [Loading, SetLoading] = useState(true)

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                SetMovies(popularMovies)
            } catch (err) {
                console.log(err)
                SetError("Failed to load movies...")
            }
            finally {
                SetLoading(false)
            }
        }
        loadPopularMovies()
    }, [])

    const handleSearch = async (e) => {
        e.preventDefault()
        if (!SearchQuery.trim()) return
        if (Loading) return 
        SetLoading(true)

        try{
            const searchResults = await searchMovies(SearchQuery)
            SetMovies(searchResults)
            SetError(null)
        }catch(err){
            console.log(err)
            SetError("Failed to load movies...")
        }finally{
            SetLoading(false)
        }
    };

    return <div>
        <div className="home">
            <form onSubmit={handleSearch} className="on-search">
                <input type="text" value={SearchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="search for movies..." className="search-input"></input>
                <button type="submit" className="search-input-btn">Search</button>
            </form>

            {Error && <div className="error-message">{Error}</div>}

            {Loading ? <div className="loading">Loading...</div> :<div className="movie-list">
                {Movies.map((movie) => movie.title.toLowerCase().startsWith(SearchQuery) && (<MovieCard movie={movie} key={movie.id} />))}
            </div>}
        </div>
    </div>

}
export default Home