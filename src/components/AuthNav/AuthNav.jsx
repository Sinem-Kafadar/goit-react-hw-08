import { NavLink } from 'react-router-dom';
import css from './AuthNav.module.css';

const AuthNav = () => {
  return (
    <nav className={css.container}>
      {/* /register ve /login değerine sahip NavLink'ler */}
      <NavLink
        to="/register"
        className={({ isActive }) =>
          isActive ? `${css.link} ${css.linkActive}` : css.link
        }
      >
        Register
      </NavLink>
      <NavLink
        to="/login"
        className={({ isActive }) =>
          isActive ? `${css.link} ${css.linkActive}` : css.link
        }
      >
        Log In
      </NavLink>
    </nav>
  );
};

export default AuthNav;
