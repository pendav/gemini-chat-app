import Dexie, { Table } from 'dexie';

export interface Chat {
  id?: number;
  title: string;
  updatedAt: number;
  userEmail: string;
}

export interface Message {
  id?: number;
  chatId: number; // Relación con la tabla Chat
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export class MyDatabase extends Dexie {
  chats!: Table<Chat>;
  messages!: Table<Message>;

  constructor() {
    super('GeminiChatDB');
    this.version(2).stores({
      chats: '++id, userEmail, updatedAt',
      messages: '++id, chatId' // Indexamos chatId para filtrar rápido
    });
  }
}

export const db = new MyDatabase();