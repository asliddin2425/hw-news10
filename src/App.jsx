import {Header} from '/src/components/news/header/header'
import {NewsSearch} from '/src/components/news/newsSearch/newsSearch'
import {Data} from '/src/components/news/main/data'
import { NewsList } from './components/news/main/NewsList'
import { Footer } from './components/news/footer/footer'
import { AcideCard } from './components/news/acide/acideList'
import { DataAcide } from './components/news/acide/data/data'
export function App(){
    return(
        <>
            <Header/>
            <NewsSearch/>
            <NewsList Data={Data} />
            <Footer />
            <AcideCard DataAcide={DataAcide} />
        </>
    )
}
