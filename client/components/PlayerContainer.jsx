function PlayerContainer({ players, currentPlayerIndex, onNextTurn }) {
  return (
    <div className="player-container">
        {players.map((player, index) => (
            <div key={index} className={`player ${index === currentPlayerIndex ? 'active' : ''}`}>
                <h2>Player {index + 1}</h2>
                <p>Score: {player.score}</p>
            </div>
        ))}
        <button onClick={onNextTurn}>Next Turn</button>
    </div>
  );
};
export default PlayerContainer;