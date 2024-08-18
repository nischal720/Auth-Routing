import { lazy } from "react";

const Team = lazy(() => import("../scenes/team"));
const Contacts = lazy(() => import("../scenes/contacts"));
const Invoices = lazy(() => import("../scenes/invoices"));
const Form = lazy(() => import("../scenes/form"));
const FAQ = lazy(() => import("../scenes/faq"));
const Geography = lazy(() => import("../scenes/geography"));

const Dashboard = lazy(() => import("../scenes/dashboard"));
export const routes = [
  { path: "/", component: <Dashboard /> },
  { path: "/team", component: <Team /> },
  { path: "/contacts", component: <Contacts /> },
  { path: "/invoices", component: <Invoices /> },
  { path: "/form", component: <Form /> },
  { path: "/faq", component: <FAQ /> },
  { path: "/geography", component: <Geography /> },
];
