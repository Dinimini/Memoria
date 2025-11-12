import { useState } from 'react';

function CardContainer() {
  const [cards, setCards] = useState([]);
  const [turn, setTurn] = useState(0);


    return (
    <div>
      <h2>Cards</h2>
      {/* Render cards here */}
    </div>
  );
};
export default CardContainer;