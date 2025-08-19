import Header_component from '../components/reusable_components/header_component.js'
import '../style/index.css'

function Home_component() {
    return (
        <>
        <div className='container'>
        <Header_component />
        <h1>the main content</h1>
        </div>
        </>
    )
}


export default Home_component;