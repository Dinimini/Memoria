import { useState } from "react";

function CardCreator() {
    const [name, setName] = useState("name");
    const [url, setUrl] = useState("url");
    async function handleSubmit() {
        try {
    const response = await fetch('/api/card', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, url }),
    });
      const data = await response.json();
    } catch (error) {
      console.error('Error fetching cards:', error);
    }
    }
  return (
    <div>
        <h2>Create a New Card</h2>
        <input type="text" value={name} onChange={(event)=>setName(event.target.value)}></input>
        <input type="text" value={url} onChange={(event)=>setUrl(event.target.value)}></input>
        <button onClick={handleSubmit}>Create Card</button>
    </div>
  );
}

export default CardCreator;