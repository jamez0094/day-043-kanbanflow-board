import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchBoard = async () => {
  try {
    const response = await api.get('/board');
    return response.data;
  } catch (error) {
    console.error('API Error (fetchBoard):', error);
    throw error;
  }
};

export const addColumn = async (title) => {
  try {
    const response = await api.post('/board/columns', { title });
    return response.data;
  } catch (error) {
    console.error('API Error (addColumn):', error);
    throw error;
  }
};

export const addCard = async (columnId, title) => {
  try {
    const response = await api.post(`/board/columns/${columnId}/cards`, { title });
    return response.data;
  } catch (error) {
    console.error('API Error (addCard):', error);
    throw error;
  }
};

export const moveCard = async (cardId, newColumnId, newIndex) => {
  try {
    const response = await api.put(`/board/cards/move`, {
      cardId,
      newColumnId,
      newIndex,
    });
    return response.data;
  } catch (error) {
    console.error('API Error (moveCard):', error);
    throw error;
  }
};
