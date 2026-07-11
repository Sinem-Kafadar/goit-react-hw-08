import RegistrationForm from '../components/RegistrationForm/RegistrationForm';

const Registration = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '70px',
      }}
    >
      <h1
        style={{
          fontSize: '35px',
          fontWeight: '700',
          marginTop: '28px',
          marginBottom: '25px',
          color: '#0f172a',
        }}
      >
        Register
      </h1>

      <RegistrationForm />
    </div>
  );
};

export default Registration;
