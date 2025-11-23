import { Data } from './data'
import './header.css'
import { HeaderList } from './headerList'

export function Header(){
    return (
        <>
            {Data.map(item => (<HeaderList key={item.id}  {...item}/>))}
        </>
    )
}
