import { NavLink } from 'react-router-dom';

const Header = () => {
    return (
        <header className="header">
            <div className="container header__inner">
                <NavLink to="/" className="logo">
                    Movie Search
                </NavLink>

                <nav className="nav">
                    <NavLink
                        to="/"
                        className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}
                    >
                        Главная
                    </NavLink>
                    <NavLink
                        to="/favorites"
                        className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}
                    >
                        Избранное
                    </NavLink>
                </nav>
            </div>
        </header>
    );
};

export default Header;