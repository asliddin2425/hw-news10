import './newsSearch.css'
export function NewsSearch(){
    return(
        <div className="news-search">
            <h1>Yangiliklar</h1>
            <div id='search'>
                <img src="./assets/search.svg" alt="icon" />
                <input type="search" placeholder='Izlash' />
            </div>
        </div>
    )
}
