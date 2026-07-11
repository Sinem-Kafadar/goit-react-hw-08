import AppBar from '../AppBar/AppBar';

// {children} prop'u render edilir
const Layout = ({ children }) => {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 16px' }}>
      {/* AppBar bileşeni görüntülenir */}
      <AppBar />
      <main>{children}</main>
    </div>
  );
};

export default Layout;
