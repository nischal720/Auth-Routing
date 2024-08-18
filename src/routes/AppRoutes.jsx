import React, { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";

import Login from "../scenes/login";
import { routes } from "./routes";
import AppLayout from "../layout/AppLayout";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<h1>...Loading</h1>}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="*"
            element={
              <PrivateRoute>
                <Routes>
                  <Route path="/" element={<AppLayout />}>
                    {routes.map((route, index) => {
                      return (
                        <Route
                          path={route.path}
                          element={route.component}
                          key={index + route.path}
                        />
                      );
                    })}
                  </Route>
                </Routes>
              </PrivateRoute>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
