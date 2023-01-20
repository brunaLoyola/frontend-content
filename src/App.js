import React from 'react';
import Header from './Header';
import Content from './Content';
import './App.css';

class App extends React.Component {
  render() {
    return (
      <>
        <Header />
        <h1>Exercise - Frontend content</h1>
        <Content />

      </>
    );
  }
}

export default App;
