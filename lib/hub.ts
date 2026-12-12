import type { Message } from './types';

type Listener = (message: Message) => void;

const chatServer = globalThis as typeof globalThis & {
  practicumChatListeners?: Set<Listener>;
};

// Оба маршрута чата используют один набор подписчиков в процессе Next.js.
const listeners = (chatServer.practicumChatListeners ??= new Set<Listener>());

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function publish(message: Message): void {
  for (const listener of listeners) {
    try {
      listener(message);
    } catch {
      // слушатель мог отключиться — не роняем остальных
    }
  }
}

export function subscribersCount(): number {
  return listeners.size;
}
