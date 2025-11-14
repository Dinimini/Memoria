import { useState, useContext, useEffect } from 'react';

function Card({ url, id, name, flipped, matched, onClick }) {
  return (
    <div onClick={onClick}>
      <div style={{
        width: '100px',
        height: '100px',
        overflow: 'hidden',
        position: 'relative',
        backgroundImage: `url(${url})`
      }}>
        {(flipped) ? (
          <div
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'none'
            }}
          />
        ) : (matched) ? (
          <div style={{
            backgroundColor: 'gray',
            width: '100%',
            height: '100%',
          }}>matched</div>
        ) : (
          <div style={{
            backgroundColor: 'lightgray',
            width: '100%',
            height: '100%',
          }}></div>
        )}
      </div>
    </div>
  );
}
export default Card;