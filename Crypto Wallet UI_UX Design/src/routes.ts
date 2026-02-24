import { createBrowserRouter } from "react-router";
import { Login } from "./components/Login";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { Wallet } from "./components/Wallet";
import { Transactions } from "./components/Transactions";
import { Send } from "./components/Send";
import { Receive } from "./components/Receive";
import { Settings } from "./components/Settings";
import { Signup } from "./components/Signup";


export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/",
    Component: Layout,
      
    children: [
      { index: true, Component: Dashboard },
      { path: "wallet", Component: Wallet },
      { path: "transactions", Component: Transactions },
      { path: "send", Component: Send },
      { path: "receive", Component: Receive },
      { path: "settings", Component: Settings },
    ],
  },
]);