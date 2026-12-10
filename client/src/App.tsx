import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Land from "./pages/Land";
import Parcel from "./pages/Parcel";
import Region from "./pages/Region";
import BuyingDirect from "./pages/BuyingDirect";
import Family from "./pages/Family";
import Guides from "./pages/Guides";
import Guide from "./pages/Guide";
import Referral from "./pages/Referral";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/land" component={Land} />
      <Route path="/land/:slug" component={Parcel} />
      <Route path="/region" component={Region} />
      <Route path="/buying-direct" component={BuyingDirect} />
      <Route path="/family" component={Family} />
      <Route path="/guides" component={Guides} />
      <Route path="/guides/:slug" component={Guide} />
      <Route path="/referral" component={Referral} />
      <Route path="/contact" component={Contact} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;