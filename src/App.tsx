import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonSpinner,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from "@ionic/react";

import { IonReactRouter } from "@ionic/react-router";
import { Navigate, Route } from "react-router-dom";

import {
  homeOutline,
  mapOutline,
  addCircle,
  chatbubbleOutline,
  personOutline,
} from "ionicons/icons";

import Inicio from "./pages/Inicio";
import Mapa from "./pages/Mapa";
import Reportar from "./pages/Reportar";
import Comunidad from "./pages/Comunidad";
import Perfil from "./pages/Perfil";
import TodosReportes from "./pages/TodosReportes";
import Guardados from "./pages/Guardados";
import Preferencias from "./pages/Preferencias";

import Login from "./pages/Login";
import Registro from "./pages/Registro";

import {
  AuthProvider,
  useAuth,
} from "./context/AuthContext";

/* Ionic CSS */
import "@ionic/react/css/core.css";
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import "./theme/variables.css";

setupIonicReact();

const AppTabs: React.FC = () => {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/mapa" element={<Mapa />} />
        <Route path="/reportar" element={<Reportar />} />
        <Route path="/comunidad" element={<Comunidad />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/reportes" element={<TodosReportes />} />
        <Route path="/guardados" element={<Guardados />} />
        <Route path="/preferencias" element={<Preferencias />} />

        <Route
          path="/"
          element={<Navigate to="/inicio" replace />}
        />
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="inicio" href="/inicio">
          <IonIcon icon={homeOutline} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>

        <IonTabButton tab="mapa" href="/mapa">
          <IonIcon icon={mapOutline} />
          <IonLabel>Mapa</IonLabel>
        </IonTabButton>

        <IonTabButton tab="reportar" href="/reportar">
          <IonIcon icon={addCircle} />
          <IonLabel>Reportar</IonLabel>
        </IonTabButton>

        <IonTabButton tab="comunidad" href="/comunidad">
          <IonIcon icon={chatbubbleOutline} />
          <IonLabel>Comunidad</IonLabel>
        </IonTabButton>

        <IonTabButton tab="perfil" href="/perfil">
          <IonIcon icon={personOutline} />
          <IonLabel>Perfil</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

const ProtectedTabs: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f8efed",
        }}
      >
        <IonSpinner name="crescent" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <AppTabs />;
};

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <AuthProvider>
          <IonRouterOutlet>
            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/registro"
              element={<Registro />}
            />

            <Route
              path="/*"
              element={<ProtectedTabs />}
            />
          </IonRouterOutlet>
        </AuthProvider>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;