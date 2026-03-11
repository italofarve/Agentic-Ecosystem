import { Switch, Route, Router as WouterRouter } from "wouter";
import BusinessDashboard from "@/pages/BusinessDashboard";
import TechnicalDashboard from "@/pages/TechnicalDashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={BusinessDashboard} />
      <Route path="/tech" component={TechnicalDashboard} />
      <Route>
        <div className="min-h-screen flex items-center justify-center bg-[hsl(220,20%,7%)] text-gray-100">
          <div className="text-center">
            <h1 className="text-2xl font-bold">404 - Not Found</h1>
            <p className="mt-2 text-gray-400">The page you're looking for doesn't exist.</p>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
