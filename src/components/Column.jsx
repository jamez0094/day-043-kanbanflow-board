import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import Card from './Card';
import AddItemForm from './AddItemForm';

function Column({ column, cards, onAddCard }) {
  return (
    <div className="flex-shrink-0 w-80 bg-blue-50 bg-opacity-90 rounded-xl shadow-lg p-4 flex flex-col max-h-[calc(100vh-140px)]">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 px-2 no-select">{column.title}</h2>
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-grow overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 ${
              snapshot.isDraggingOver ? 'bg-blue-100 bg-opacity-70 rounded-md' : ''
            }`}
          >
            {cards.map((card, index) => (
              <Card key={card.id} card={card} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
      <div className="mt-4">
        <AddItemForm
          placeholder="Add a new card..."
          buttonText="Add Card"
          onSubmit={(title) => onAddCard(column.id, title)}
        />
      </div>
    </div>
  );
}

export default Column;
