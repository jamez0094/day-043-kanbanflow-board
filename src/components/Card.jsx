import React from 'react';
import { Draggable } from 'react-beautiful-dnd';

function Card({ card, index }) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-lg shadow-sm p-4 mb-3 cursor-grab transform transition-transform duration-100 ease-in-out
            ${snapshot.isDragging ? 'rotate-1 scale-105 shadow-md ring-2 ring-blue-400' : ''}
          `}
        >
          <h3 className="font-medium text-gray-800 text-lg mb-1 no-select">{card.title}</h3>
          {card.description && <p className="text-gray-600 text-sm no-select">{card.description}</p>}
        </div>
      )}
    </Draggable>
  );
}

export default Card;
