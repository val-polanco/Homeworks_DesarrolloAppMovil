import {
  IonApp,
  IonRouterOutlet,
  setupIonicReact,
} from "@ionic/react";

import { IonReactRouter } from "@ionic/react-router";
import { Navigate, Route } from "react-router-dom";

import Tracking from "./pages/Tracking";
import History from "./pages/History";

import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";
import "@ionic/react/css/padding.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import "leaflet/dist/leaflet.css";
import "./theme/variables.css";

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>

        <Route
          path="/tracking"
          element={<Tracking />}
        />

        <Route
          path="/history"
          element={<History />}
        />

        <Route
          path="/"
          element={
            <Navigate
              to="/tracking"
              replace
            />
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to="/tracking"
              replace
            />
          }
        />

      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
