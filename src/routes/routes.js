import { nanoid } from "nanoid";
import { lazy } from "react";

const Team = lazy(() => import("../scenes/team"));
const Contacts = lazy(() => import("../scenes/contacts"));
const Invoices = lazy(() => import("../scenes/invoices"));
const Form = lazy(() => import("../scenes/form"));
const FAQ = lazy(() => import("../scenes/faq"));
const Geography = lazy(() => import("../scenes/geography"));

const Dashboard = lazy(() => import("../scenes/dashboard"));
export const routes = [
  { path: "/", component: <Dashboard />, id: nanoid() },
  { path: "/team", component: <Team />, id: nanoid() },
  { path: "/contacts", component: <Contacts />, id: nanoid() },
  { path: "/invoices", component: <Invoices />, id: nanoid() },
  { path: "/form", component: <Form />, id: nanoid() },
  { path: "/faq", component: <FAQ />, id: nanoid() },
  { path: "/geography", component: <Geography />, id: nanoid() },
];
