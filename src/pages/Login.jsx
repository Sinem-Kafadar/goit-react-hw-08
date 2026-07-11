import LoginForm from '../components/LoginForm/LoginForm';

const Login = () => {
  return (
    <div
      style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      
      <h2
        style={{
          fontSize: '50px',
          fontWeight: '700',
          marginBottom: '20px',
        }}
      ></h2>
      <h2
        style={{
          fontSize: '42px',
          fontWeight: '700',
          marginBottom: '18px',
        }}
      >
        Log In
      </h2>

      <LoginForm />
    </div>
  );
};

export default Login;
