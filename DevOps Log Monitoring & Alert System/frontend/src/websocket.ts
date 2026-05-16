import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const BACKEND_URL = 'http://localhost:4000';

let stompClient: Client | null = null;

export const connectWebSocket = (callbacks: {
  onLog?: (log: any) => void;
  onAlert?: (alert: any) => void;
  onIncident?: (incident: any) => void;
  onSystemMetrics?: (metrics: any) => void;
  onConnect?: () => void;
  onDisconnect?: () => void;
}) => {
  stompClient = new Client({
    webSocketFactory: () => new SockJS(`${BACKEND_URL}/ws`),
    reconnectDelay: 5000,
    onConnect: () => {
      console.log('WebSocket connected to Spring Boot backend');
      callbacks.onConnect?.();

      stompClient?.subscribe('/topic/logs/new', (msg) => {
        callbacks.onLog?.(JSON.parse(msg.body));
      });

      stompClient?.subscribe('/topic/alerts/new', (msg) => {
        callbacks.onAlert?.(JSON.parse(msg.body));
      });

      stompClient?.subscribe('/topic/incidents/new', (msg) => {
        callbacks.onIncident?.(JSON.parse(msg.body));
      });

      stompClient?.subscribe('/topic/metrics/system', (msg) => {
        callbacks.onSystemMetrics?.(JSON.parse(msg.body));
      });
    },
    onDisconnect: () => {
      console.log('WebSocket disconnected');
      callbacks.onDisconnect?.();
    },
    onStompError: (frame) => {
      console.error('STOMP error', frame);
    },
  });

  stompClient.activate();
  return stompClient;
};

export const disconnectWebSocket = () => {
  stompClient?.deactivate();
  stompClient = null;
};

export { BACKEND_URL };
