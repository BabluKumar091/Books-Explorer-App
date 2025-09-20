import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import BookDetails from './pages/BookDetails';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/books/:id" component={BookDetails} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;