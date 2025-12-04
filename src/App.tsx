import "./App.css";
import ApplicationRoute from "./routes/ApplicationRoute";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div>
      <ApplicationRoute />
      <Toaster />
    </div>
  );
}

export default App;
