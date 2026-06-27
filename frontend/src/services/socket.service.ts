import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;

/**
 * Backend socket events (server/index.js):
 * - connection (built-in)
 * - disconnect (built-in)
 *
 * TODO: Backend custom events not implemented yet:
 * - emergency:created
 * - emergency:updated
 * - driver:location
 * - driver:accepted
 * - hospital:notified
 * - trip:started
 * - trip:completed
 * - notification:new
 * - chat:message
 */

export const SOCKET_EVENTS = {
  CONNECT: "connect",
  DISCONNECT: "disconnect",
  // TODO: Implement on backend
  EMERGENCY_CREATED: "emergency:created",
  EMERGENCY_UPDATED: "emergency:updated",
  DRIVER_LOCATION: "driver:location",
  DRIVER_ACCEPTED: "driver:accepted",
  HOSPITAL_NOTIFIED: "hospital:notified",
  TRIP_STARTED: "trip:started",
  TRIP_COMPLETED: "trip:completed",
  NOTIFICATION_NEW: "notification:new",
  CHAT_MESSAGE: "chat:message",
} as const;

export type SocketEventMap = {
  [SOCKET_EVENTS.CONNECT]: () => void;
  [SOCKET_EVENTS.DISCONNECT]: (reason: string) => void;
  [SOCKET_EVENTS.EMERGENCY_CREATED]: (data: unknown) => void;
  [SOCKET_EVENTS.EMERGENCY_UPDATED]: (data: unknown) => void;
  [SOCKET_EVENTS.DRIVER_LOCATION]: (data: unknown) => void;
  [SOCKET_EVENTS.DRIVER_ACCEPTED]: (data: unknown) => void;
  [SOCKET_EVENTS.HOSPITAL_NOTIFIED]: (data: unknown) => void;
  [SOCKET_EVENTS.TRIP_STARTED]: (data: unknown) => void;
  [SOCKET_EVENTS.TRIP_COMPLETED]: (data: unknown) => void;
  [SOCKET_EVENTS.NOTIFICATION_NEW]: (data: unknown) => void;
  [SOCKET_EVENTS.CHAT_MESSAGE]: (data: unknown) => void;
};

export function getSocket(): Socket | null {
  return socket;
}

export function initSocket(token?: string): Socket {
  if (socket?.connected) return socket;

  socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000", {
    autoConnect: false,
    auth: token ? { token } : undefined,
    transports: ["websocket"],
  });

  return socket;
}

export function connectSocket(token?: string): void {
  const s = initSocket(token);
  if (!s.connected) s.connect();
}

export function disconnectSocket(): void {
  if (socket?.connected) {
    socket.disconnect();
  }
  socket = null;
}

export function onSocketEvent<K extends keyof SocketEventMap>(
  event: K,
  handler: SocketEventMap[K]
): () => void {
  const s = getSocket();
  if (!s) return () => {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  s.on(event, handler as any);
  return () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    s.off(event, handler as any);
  };
}

export function emitSocketEvent(event: string, data?: unknown): void {
  const s = getSocket();
  if (s?.connected) {
    s.emit(event, data);
  }
}

// TODO: Backend room join events not implemented yet
export function joinRoleRoom(role: string, userId: string): void {
  emitSocketEvent("join", { role, userId });
}

export function joinEmergencyRoom(emergencyId: string): void {
  emitSocketEvent("join:emergency", { emergencyId });
}
