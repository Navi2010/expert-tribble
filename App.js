import React from 'react';
import Child from './Child';

function App() {
  return (
    <div>
      <h1>React Props 💻</h1>
      <Child name="Navi" age={14} />
      <Child name="Alex" age={16} />
    </div>
  );
}

export default App;
