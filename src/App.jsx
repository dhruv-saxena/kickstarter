import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "@/pages/Home";
import MultiStepForm from "@/pages/MultiStepForm";
import { Button } from "@/components/ui/button";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <nav className="border-b">
          <div className="container mx-auto px-4 py-4 flex items-center gap-4">
            <Link to="/" className="text-xl font-bold">
              React Boilerplate
            </Link>
            <div className="flex gap-2 ml-auto">
              <Link to="/">
                <Button variant="ghost">Home</Button>
              </Link>
              <Link to="/form">
                <Button variant="ghost">Form Example</Button>
              </Link>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/form" element={<MultiStepForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
