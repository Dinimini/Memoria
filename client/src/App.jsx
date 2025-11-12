import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [cards, setCards] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [secondId, setSecondId] = useState(null);

  async function fetchCards() {
    try {
      const response = await fetch('/api/cards/8');
      const data = await response.json();
      setCards(data);
    } catch (error) {
      console.error('Error fetching cards:', error);
    }
  }

  useEffect(() => {
    fetchCards();
    shuffleCards();
  }, []);

  function shuffleCards() {
    const indexes = cards.map((c, index) => index);
    const shuffledCards = new Array(cards.length);
    for (let i = cards.length - 1; i > 0; i--) {
      const randomIndex = indexes[Math.floor(Math.random() * indexes.length)];
      shuffledCards[i] = cards[randomIndex];
      indexes = indexes.filter((index) => index !== randomIndex);
    }
    setCards(shuffledCards);
  }

  return (
    <>

    </>
  )
}

export default App;
