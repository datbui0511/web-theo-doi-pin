import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Vehicles from "@/pages/Vehicles";
import Drivers from "@/pages/Drivers";
import Reports from "@/pages/Reports";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Import Chatbot vào đây
import Chatbot from "./components/Chatbot";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/vehicles" component={Vehicles} />
      <Route path="/drivers" component={Drivers} />
      <Route path="/reports" component={Reports} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
          
          {/* Đặt Chatbot ở đây để nó luôn nổi trên mọi trang */}
          <Chatbot />
          
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;