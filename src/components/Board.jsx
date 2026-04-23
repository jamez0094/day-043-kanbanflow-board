import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import Column from './Column';
import AddItemForm from './AddItemForm';

function Board({ board, onAddColumn, onAddCard }) {
  const sortedColumns = [...board.columns].sort((a, b) => a.order - b.order);

  return (
    <div className="flex overflow-x-auto p-4 gap-6 scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100">
      {sortedColumns.map((column) => {
        const columnCards = board.cards
          .filter(card => card.columnId === column.id)
          .sort((a, b) => a.order - b.order);
        return (
          <Column
            key={column.id}
            column={column}
            cards={columnCards}
            onAddCard={onAddCard}
          />
        );
      })}
      <div className="flex-shrink-0 w-80">
        <AddItemForm
          placeholder="Add a new column..."
          buttonText="Add Column"
          onSubmit={onAddColumn}
          className="bg-white bg-opacity-80 p-4 rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}

export default Board;
