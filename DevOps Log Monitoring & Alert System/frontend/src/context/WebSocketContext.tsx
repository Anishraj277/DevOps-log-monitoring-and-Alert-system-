import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

interface WebSocketContextType {
  client: Client | null;
  connected: boolean;
}

const WebSocketContext = createContext<WebSocketContextType>({ client: null, connected: false });

export const useWebSocket = () => useContext(WebSocketContext);

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const clientRef = useRef<Client | null>(null);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:4000/ws'),
      reconnectDelay: 5000,
      onConnect: () => {
        console.log('STOMP Connected');
        setConnected(true);
      },
      onDisconnect: () => {
        console.log('STOMP Disconnected');
        setConnected(false);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, []);

  return (
    <WebSocketContext.Provider value={{ client: clientRef.current, connected }}>
      {children}
    </WebSocketContext.Provider>
  );
};
