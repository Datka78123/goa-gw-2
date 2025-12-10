import Items from "../components/itemlis"
import Hero from "../components/hero"

export default function HomePage({ language }) {
    return (
        <> 
            <Hero /> 
            <Items language={language} />
        </>
    )
}