import MovieCard from "../components/MovieCard.Jsx"
import { use, useState } from "react";
import '../css/Home.css'

function Home() {
    const [searchQuery, setSearchQuery] = useState("");


    const movies = [
     
    ];

    const handleSearch = (e) => {
        e.preventDefault()
        alert(searchQuery)
        setSearchQuery("")
    };
    

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type=" text" 
                placeholder="Search for Movies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />
                 <button type="submit" className="search-button">Search</button>
            </form>
           
            <div className="movies-grid">
                {movies.map
                    (movie => 
                        (
                        <MovieCard movie={movie} key={movie.id}/> 
                        )
                    )}
            </div>
        </div>
    );        
}

export default Home