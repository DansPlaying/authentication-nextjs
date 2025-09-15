'use client'
import { useEffect, useState } from "react";

export default function Home() {
  const [connectionStatus, setConnectionStatus] = useState("Connecting...");
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    const eventSource = new EventSource("/api/sse");

    eventSource.onopen = () => {
      setConnectionStatus("Connected");
    }

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log()
      setMessages((prev) => [...prev, data.message]);
    }

    eventSource.onerror = () => {
      setConnectionStatus("Connecting...")
    }

  }, []);

  return (
    <>
      <section className="h-full flex justify-center items-center bg-black">
        <h1 className="text-white text-5xl">Dashboard</h1>

      </section>
      <div className="p-8">
        <h2 className="text-xl font-semibold mb-4">Server Messages:</h2>
        <ul className="space-y-2">
          {
            messages.map((message, index) => {
              console.log(message);
              return (
                <li key={index} className="p-3 rounded shadow">
                  {message}
                </li>
              )
            })}
        </ul>
      </div>
    </>
  );
}