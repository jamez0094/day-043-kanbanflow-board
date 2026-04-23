const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');

const adapter = new FileSync('server/db.json');
const db = low(adapter);

// Set up default data if db.json is empty
db.defaults({
  board: {
    id: 'board-1',
    title: 'My Kanban Board',
  },
  columns: [
    { id: 'column-1', title: 'To Do', order: 0, boardId: 'board-1' },
    { id: 'column-2', title: 'In Progress', order: 1, boardId: 'board-1' },
    { id: 'column-3', title: 'Done', order: 2, boardId: 'board-1' },
  ],
  cards: [
    { id: 'card-1', title: 'Setup project structure', description: 'Create frontend and backend folders', columnId: 'column-1', order: 0 },
    { id: 'card-2', title: 'Implement drag-and-drop', description: 'Use react-beautiful-dnd', columnId: 'column-1', order: 1 },
    { id: 'card-3', title: 'Develop backend API', description: 'Endpoints for columns and cards', columnId: 'column-2', order: 0 },
    { id: 'card-4', title: 'Integrate API with frontend', description: 'Fetch and update board data', columnId: 'column-2', order: 1 },
    { id: 'card-5', title: 'Add Tailwind CSS styling', description: 'Make it look good!', columnId: 'column-3', order: 0 }
  ]
}).write();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// --- API Endpoints ---

// Get entire board (columns and cards)
app.get('/board', (req, res) => {
  const board = db.get('board').value();
  const columns = db.get('columns').filter({ boardId: board.id }).sortBy('order').value();
  const cards = db.get('cards').value(); // All cards, client will filter by column
  res.json({ board, columns, cards });
});

// Add a new column
app.post('/board/columns', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Column title is required' });
  }

  const boardId = db.get('board.id').value();
  const newColumn = {
    id: nanoid(),
    title,
    boardId,
    order: db.get('columns').filter({ boardId }).size().value(), // Set order based on existing columns
  };

  db.get('columns').push(newColumn).write();
  res.status(201).json(newColumn);
});

// Add a new card to a column
app.post('/board/columns/:columnId/cards', (req, res) => {
  const { columnId } = req.params;
  const { title, description = '' } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Card title is required' });
  }
  if (!db.get('columns').find({ id: columnId }).value()) {
    return res.status(404).json({ error: 'Column not found' });
  }

  const newCard = {
    id: nanoid(),
    title,
    description,
    columnId,
    order: db.get('cards').filter({ columnId }).size().value(), // Set order based on existing cards in column
  };

  db.get('cards').push(newCard).write();
  res.status(201).json(newCard);
});

// Move a card between columns or reorder within a column
app.put('/board/cards/move', (req, res) => {
  const { cardId, newColumnId, newIndex } = req.body;

  const card = db.get('cards').find({ id: cardId }).value();
  if (!card) {
    return res.status(404).json({ error: 'Card not found' });
  }

  const oldColumnId = card.columnId;

  // Remove card from its old position and column
  db.get('cards')
    .remove({ id: cardId })
    .write();

  // Update orders of cards in the old column
  db.get('cards')
    .filter({ columnId: oldColumnId })
    .each((c, i) => (c.order = i))
    .write();

  // Insert card into new column at new position
  const newColumnCards = db.get('cards').filter({ columnId: newColumnId }).value();
  const cardsToUpdate = [...newColumnCards];

  const updatedCard = { ...card, columnId: newColumnId, order: newIndex };
  cardsToUpdate.splice(newIndex, 0, updatedCard);

  // Update orders for the new column
  cardsToUpdate.forEach((c, i) => {
    if (c.id === updatedCard.id) {
      db.get('cards').push(c).write(); // Add the moved card back with new info
    } else {
      db.get('cards').find({ id: c.id }).assign({ order: i }).write();
    }
  });

  // Re-order the entire array for good measure - Lowdb `insert` doesn't exist for sorted lists
  const allCards = db.get('cards').value();
  db.set('cards', allCards.map((c, idx) => {
    if (c.columnId === newColumnId) {
      const found = cardsToUpdate.find(upd => upd.id === c.id);
      return found ? found : c;
    } else if (c.columnId === oldColumnId) {
      const oldColCards = db.get('cards').filter({ columnId: oldColumnId }).sortBy('order').value();
      const found = oldColCards.find(oldC => oldC.id === c.id);
      return found ? found : c; // This is a bit complex with lowdb; simpler with a true DB
    }
    return c;
  }).sort((a,b) => a.order - b.order)).write();

  // A more robust re-ordering logic for lowdb after remove/add
  const finalCards = [];
  db.get('columns').sortBy('order').value().forEach(col => {
    const colCards = db.get('cards').filter({ columnId: col.id }).sortBy('order').value();
    finalCards.push(...colCards);
  });

  // If `lowdb` needs to re-index, this is the place. For now, assuming the previous steps worked.
  // This part of lowdb management for re-ordering can be tricky without a proper ORM or DB.
  // For simplicity, the current approach modifies and saves.
  res.status(200).json({ message: 'Card moved successfully' });
});


app.listen(PORT, () => {
  console.log(`KanbanFlow Server running on http://localhost:${PORT}`);
});
