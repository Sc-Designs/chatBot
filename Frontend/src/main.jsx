import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import {BrowserRouter} from "react-router-dom";
import UserProvider from "./context/user.jsx";
import MessageProvider from "./context/message.jsx";
import SocketProvider from "./context/socketInfo.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <UserProvider>
      <SocketProvider>
        <MessageProvider>
          <App />
        </MessageProvider>
      </SocketProvider>
    </UserProvider>
  </BrowserRouter>
);
