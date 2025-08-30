import React, { createContext, useState } from 'react'

export const messageContext = createContext(null);

const MessageProvider = ({children}) => {
    const [message, setmessage] = useState(null);
  return (
    <messageContext.Provider value={{ message, setmessage }}>
      {children}
    </messageContext.Provider>
  );
}

export default MessageProvider