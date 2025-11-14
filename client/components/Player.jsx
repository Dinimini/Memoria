function Player({ player }) {
  return (
    <div className="player-container">
        <h2>Player</h2>
        <p>Score: {player.score}</p>
    </div>
  );
}
export default Player;