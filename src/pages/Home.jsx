const Home = () => {
  return (
    <div
  style={{
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow:
      '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)',
    textAlign: 'left',

    maxWidth: '1150px',
    width: '100%',
    margin: '0 auto',
    boxSizing: 'border-box',
  }}
>
      <h1 style={{ fontSize: '30px', margin: '0 0 16px 0', fontWeight: '800' }}>Phonebook</h1>
      <p style={{ color: '#475569', margin: 0, fontSize: '21px', lineHeight: '1.5' }}>
        Store personal contacts securely. Register or log in to manage your own private list.
      </p>
    </div>
  );
};

export default Home;
