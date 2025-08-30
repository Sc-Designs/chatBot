import React, { createContext, useState } from 'react'

export const socketContext = createContext(null);

const SocketProvider = ({children}) => {
    const [socketInfo, setSocketInfo] = useState(null);
  return (
    <socketContext.Provider value={{ socketInfo, setSocketInfo }}>
      {children}
    </socketContext.Provider>
  );
}

export default SocketProvider