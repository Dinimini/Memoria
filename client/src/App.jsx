import { useState, createContext, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import CardCreator from '../components/CardCreator.jsx'
import CardContainer from '../components/CardContainer.jsx'
import './App.css'

function App() {
  const [playerIndex, setPlayerIndex] = useState(0);
  const [cards, setCards] = useState([]);


  async function fetchCards() {
    try {
      const response = await fetch('/api/cards/6');
      const data = await response.json();
      setCards(shuffleCards(data));
    } catch (error) {
      console.error('Error fetching cards:', error);
    }
  }



  useEffect(() => {
    fetchCards();
  }, []);

  function shuffleCards(data) {
    const tempCards = data.map(card => ({ ...card }));
    tempCards.push(...data.map(card => ({ ...card })));
    const shuffledCards = new Array(data.length * 2);
    for (let i = data.length * 2 - 1; i >= 0; i--) {
      const randomIndex = Math.floor(Math.random() * tempCards.length);
      shuffledCards[i] = tempCards[randomIndex];
      shuffledCards[i]["key"] = i;
      tempCards.splice(randomIndex, 1);
    }
    return shuffledCards;
  }

  return (
    <>
      <CardCreator />
      <CardContainer cardsData={cards} />
    </>
  )
}

export default App;
