import React, { useState, useEffect } from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import Board from './components/Board';
import { fetchBoard, addColumn, addCard, moveCard } from './api/kanbanApi';

function App() {
  const [board, setBoard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getBoardData = async () => {
      try {
        const data = await fetchBoard();
        setBoard(data);
      } catch (err) {
        console.error('Failed to fetch board:', err);
        setError('Failed to load board data. Please check the server connection.');
      } finally {
        setLoading(false);
      }
    };
    getBoardData();
  }, []);

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startColumn = board.columns.find(col => col.id === source.droppableId);
    const endColumn = board.columns.find(col => col.id === destination.droppableId);
    const card = board.cards.find(c => c.id === draggableId);

    if (!card) return;

    // Optimistically update UI
    const newBoard = JSON.parse(JSON.stringify(board)); // Deep copy
    const newStartColumnCards = Array.from(newBoard.cards.filter(c => c.columnId === startColumn.id));
    const newEndColumnCards = startColumn.id === endColumn.id ? newStartColumnCards : Array.from(newBoard.cards.filter(c => c.columnId === endColumn.id));

    // Remove card from source column
    newStartColumnCards.splice(newStartColumnCards.findIndex(c => c.id === draggableId), 1);

    // Insert card into destination column
    newEndColumnCards.splice(destination.index, 0, { ...card, columnId: endColumn.id });
    
    // Reconstruct the cards array for the new board state
    newBoard.cards = newBoard.cards.filter(c => c.columnId !== startColumn.id && c.columnId !== endColumn.id);
    newBoard.cards.push(...newStartColumnCards, ...newEndColumnCards.map(c => ({ ...c, columnId: endColumn.id })));
    
    setBoard(newBoard);

    // Call API to persist changes
    try {
      await moveCard(draggableId, destination.droppableId, destination.index);
      // If API call fails, revert or show error
    } catch (apiError) {
      console.error('Failed to move card:', apiError);
      setError('Failed to move card. Please try again.');
      setBoard(board); // Revert to original state on error
    }
  };

  const handleAddColumn = async (title) => {
    try {
      const newColumn = await addColumn(title);
      setBoard(prevBoard => ({
        ...prevBoard,
        columns: [...prevBoard.columns, newColumn]
      }));
    } catch (err) {
      console.error('Failed to add column:', err);
      setError('Failed to add column.');
    }
  };

  const handleAddCard = async (columnId, title) => {
    try {
      const newCard = await addCard(columnId, title);
      setBoard(prevBoard => ({
        ...prevBoard,
        cards: [...prevBoard.cards, newCard]
      }));
    } catch (err) {
      console.error('Failed to add card:', err);
      setError('Failed to add card.');
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen text-gray-700">Loading board...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-screen text-red-600">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-100 p-8">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10 drop-shadow-md">KanbanFlow Board</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        {board && (
          <Board 
            board={board}
            onAddColumn={handleAddColumn}
            onAddCard={handleAddCard}
          />
        )}
      </DragDropContext>
    </div>
  );
}

export default App;
