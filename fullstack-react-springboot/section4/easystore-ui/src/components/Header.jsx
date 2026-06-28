import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingBasket, faTags} from '@fortawesome/free-solid-svg-icons';

// const Header =() => {

export default function Header(){

    return (
        <header className="header">
            <div className="container">
            <a href="/" className="link">
            <FontAwesomeIcon icon={faTags} className="fa-iconS"/>
            <span className="brand-title">Easy Stickers</span>
            </a>
            <nav className="nav">
            <ul>
            <li><a href="/" className="navLink">Home</a></li>
            <li><a href="/about" className="navLink">About</a></li>
            <li><a href="/contact" className="navLink">Contact</a></li>
            <li><a href="/login" className="navLink">Login</a></li>
            <li><a href="/cart" className="navLink">
            <FontAwesomeIcon icon={faShoppingBasket} />
            </a></li>
            </ul>
            </nav> 
            </div>
 
        </header>
    );
}

export function Header1(){
    
    return (
        <header className="header">
            <div className="container">
            <a href="/" className="link">
            <FontAwesomeIcon icon={faTags} className="fa-icons"/>
            <span className="brand-title">Easy Stickers</span>
            </a>
            <nav className="nav">
            <ul>
            <li><a href="/" className="navLink">Home</a></li>
            <li><a href="/about" className="navLink">About</a></li>
            <li><a href="/contact" className="navLink">Contact</a></li>
            <li><a href="/login" className="navLink">Login</a></li>
            <li><a href="/cart" className="navLink">
            <FontAwesomeIcon icon={faShoppingBasket} />
            </a></li>
            </ul>
            </nav> 
            </div>
 
        </header>
    );
}

// export default Header;