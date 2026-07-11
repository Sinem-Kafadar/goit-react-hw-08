import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../redux/auth/selectors';

// { component: Component, redirectTo = '/' } yapısına sahip prop'lar alır
const RestrictedRoute = ({ component: Component, redirectTo = '/' }) => {
  // useSelector ile isLoggedIn değerine erişilir
  const isLoggedIn = useSelector(selectIsLoggedIn);

  // Koşullu render ile redirectTo (Navigate) veya Component render edilir
  return isLoggedIn ? <Navigate to={redirectTo} /> : Component;
};

export default RestrictedRoute;
