function App() {

  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  };

  const imageStyle = {
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '8px',
  };

  return (
    <div style={containerStyle}>
      <header>
        <h1 >My Simple React Home Page</h1>
      </header>
      <main>
        <p >Welcome to my simple React home page</p>
        <img
          src="https://resizing.flixster.com/ROE8ZgODydRaQrfbSyPH9B47Ano=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8621182_i_v8_aa.jpg"
          alt="Ben 10"
          style={imageStyle}
        />
      </main>
    </div>
  );
}

export default App;
