import { NavLink } from 'react-router-dom';
import { site } from '../data/site';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-bar">
        <img className="header-graphic" src={site.headerGraphic} alt="" />
      </div>
      <nav className="header-nav" aria-label="Site">
        <div className="wrap">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/following-a-concept">Following a Concept</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
