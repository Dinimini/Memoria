import { useState } from 'react';

function Card() {
  const [flipped, setFlipped] = useState(false);
    const [matched, setMatched] = useState(false);
    return (
    <div onClick={() => setFlipped(!flipped)}>
      <h3>Card</h3>
      <p>{flipped ? 'Front Side' : 'Back Side'}</p>
    </div>
  );
};
export default Card;