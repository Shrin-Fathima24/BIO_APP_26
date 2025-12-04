import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Form from './components/Form';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [bioData, setBioData] = useState({
    name: 'Shrin Fathima T',
    class: '12th Grade',
    degree: 'Information Technology',
    schooling: 'Mother Theresa Matric Hr.Sec School',
    marks: '90%',
    email: 'shrintaj2006@gmail.com',
    address: 'Kayathar, Tuticorin Dist. ,Tamil Nadu'
  });

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home bioData={bioData} />;
      case 'about':
        return <About />;
      case 'form':
        return <Form bioData={bioData} setBioData={setBioData} />;
      default:
        return <Home bioData={bioData} />;
    }
  };

  return (
    <div className="App">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;