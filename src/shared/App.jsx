import { Suspense, useEffect, lazy } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import PrivateRoute from '../components/PrivateRoute';
import RestrictedRoute from '../components/RestrictedRoute';
import { refreshUser } from '../redux/auth/operations';
import { selectIsRefreshing } from '../redux/auth/selectors';

// Sayfaları lazy load ile asenkron yüklüyoruz (Büyük projelerin standardıdır)
const Home = lazy(() => import('../pages/Home'));
const Registration = lazy(() => import('../pages/Registration'));
const Login = lazy(() => import('../pages/Login'));
const Contacts = lazy(() => import('../pages/Contact'));

const App = () => {
  // useDispatch() metodu kullanılır
  const dispatch = useDispatch();
  
  // useSelector() ile isRefreshing değeri alınır
  const isRefreshing = useSelector(selectIsRefreshing);

  // useEffect içinde refreshUser çağrılır, bağımlılık dizisinde dispatch vardır
  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  // isRefreshing true ise bir placeholder görüntülenir
  if (isRefreshing) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Kullanıcı bilgileri güncelleniyor, lütfen bekleyin... ⏳</div>;
  }

  // isRefreshing false ise Layout ve içinde Routes render edilir
  return (
    <Layout>
      <Suspense fallback={<div>Sayfa yükleniyor... 🔄</div>}>
        <Routes>
          {/* yoluna sahip Home bileşeni */}
          <Route path="/" element={<Home />} />

          {/* /register yoluna sahip RestrictedRoute bileşeni */}
          <Route
            path="/register"
            element={
              <RestrictedRoute
                redirectTo="/contacts"
                component={<Registration />}
              />
            }
          />

          {/* /login yoluna ve RestrictedRoute eşleşmesi */}
          <Route
            path="/login"
            element={
              <RestrictedRoute
                redirectTo="/contacts"
                component={<Login />}
              />
            }
          />

          {/* /contacts ve PrivateRoute eşleşmesi */}
          <Route
            path="/contacts"
            element={
              <PrivateRoute
                redirectTo="/login"
                component={<Contacts />}
              />
            }
          />
        </Routes>
      </Suspense>
    </Layout>
  );
};

export default App;



