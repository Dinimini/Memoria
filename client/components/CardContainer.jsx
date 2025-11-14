import { useState, useEffect } from 'react';
import Card from './Card';

function CardContainer({ cardsData }) {
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedKeys, setMatchedKeys] = useState([]);
  const [selectedKeys, setSelectedKeys] = useState([]);

  function handleCardClick(id, key) {
    if (flippedIds.length == 0) {
      setFlippedIds([id]);
      setSelectedKeys([key]);
    } else if (flippedIds.length == 1) {
      setFlippedIds([...flippedIds, id]);
      setSelectedKeys([...selectedKeys, key]);
    } else if (flippedIds.length == 2) {
      if (flippedIds[0] === flippedIds[1]) {
        setMatchedKeys([...matchedKeys, ...selectedKeys]);
      }
      setFlippedIds([]);
      setSelectedKeys([]);
    }
    console.log('Flipped IDs:', flippedIds);
    console.log('Selected Keys:', selectedKeys);
    console.log('Matched Keys:', matchedKeys);
  }    

  
  return (
    <div>
      <h2>Cards</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
        {cardsData.map(card => (
          <Card
            key={card.key}
            uniqueKey={card.key}
            id={card.id}
            name={card.name}
            url={card.url}
            flipped={selectedKeys.includes(card.key)}
            matched={matchedKeys.includes(card.key)}
            onClick={() => handleCardClick(card.id, card.key)}
          />
        ))}
      </div>
    </div>
  );
}
export default CardContainer;