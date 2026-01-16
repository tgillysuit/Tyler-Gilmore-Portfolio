import { useState } from 'react';

function App() {
  const [showSlotMachine, setShowSlotMachine] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleWinComplete = () => {
    setIsTransitioning(true);
    
  };

  return (
    <main className="relative overflow-hidden">
      Hello World!
    </main>
  );
}

export default App;