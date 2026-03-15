import { openDB } from 'idb';

const DB_NAME = 'inflection_v1';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('prices')) {
        const store = db.createObjectStore('prices', { 
          keyPath: 'id', 
          autoIncrement: true 
        });
        store.createIndex('by-name', 'name');
        store.createIndex('by-date', 'date');
      }
    },
  });
};

export const savePriceEntry = async (entry) => {
  const db = await initDB();
  return db.add('prices', { ...entry, date: new Date().toISOString() });
};

export const getAllPrices = async () => {
  const db = await initDB();
  return db.getAll('prices');
};