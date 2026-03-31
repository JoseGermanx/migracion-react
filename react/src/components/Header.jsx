
import "./Header.css"

const Header = ({clase, titulo }) => {
    return (
        <header className={clase}>
            <h1>{titulo}</h1>
        </header>
    )
}

export default Header;