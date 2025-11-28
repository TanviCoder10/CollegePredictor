import React, { useState } from 'react';
import CollegeCard from './components/CollegeCard';
import './App.css';

function App() {
  const [percentile, setPercentile] = useState('');
  const [category, setCategory] = useState('GOPENS');
  const [city, setCity] = useState('');
  const [results, setResults] = useState([]);

  const handlePredict = async () => {
    const res = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ percentile, category, city })
    });

    const data = await res.json();
    setResults(data);
  };

  return (
    <div className="App">
      <h1>CAP College Predictor</h1>
      <input
        value={percentile}
        onChange={e => setPercentile(e.target.value)}
        placeholder="Your Percentile"
        type="number"
      />
      <input
        value={category}
        onChange={e => setCategory(e.target.value)}
        placeholder="Category (e.g. GOPENS)"
      />
      <input
        value={city}
        onChange={e => setCity(e.target.value)}
        placeholder="Preferred City (e.g. Jalgaon)"
      />
      <button onClick={handlePredict}>Predict</button>

      <div className="results">
        {results.length === 0 ? <p>No matches found.</p> : results.map((clg, i) => (
          <CollegeCard key={i} data={clg} category={category} />
        ))}
      </div>
    </div>
  );
}

export default App;