import { createContext, useContext, useState } from "react";

const SignalRStatusContext = createContext();

export function SignalRStatusProvider({ children }) {
  const [status, setStatus] = useState("disconnected");
  // مقادیر ممکن: disconnected | connecting | reconnecting | connected | closed

  return (
    <SignalRStatusContext.Provider value={{ status, setStatus }}>
      {children}
    </SignalRStatusContext.Provider>
  );
}

export function useSignalRStatus() {
  return useContext(SignalRStatusContext);
}
