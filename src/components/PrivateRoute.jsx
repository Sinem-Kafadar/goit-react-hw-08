import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn, selectIsRefreshing } from '../redux/auth/selectors';

//  { component: Component, redirectTo = '/' } yapısına sahip prop'lar alır
const PrivateRoute = ({ component: Component, redirectTo = '/' }) => {
  // useSelector ile isLoggedIn ve isRefreshing değerlerine erişilir
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const isRefreshing = useSelector(selectIsRefreshing);

  // Eğer kullanıcı yenileniyorsa hiçbir şey yapma, bekle
  const shouldRedirect = !isLoggedIn && !isRefreshing;

  // Koşullu render ile redirectTo (Navigate) veya Component render edilir
  return shouldRedirect ? <Navigate to={redirectTo} /> : <Component />;
};

export default PrivateRoute;

