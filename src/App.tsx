import "./App.css";
import { AutorizationPage } from "./Components/Autorization/AutorizationPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToDoPage } from "./Components/ToDoPage/ToDoPage";
import { Provider } from "react-redux";
import { store } from "./store";

function App() {
  return (
    <BrowserRouter>
      <Provider store={store}>
        <Routes>
          <Route path="/" index element={<AutorizationPage />} />
          <Route path="/toDos" element={<ToDoPage />} />
        </Routes>
      </Provider>
    </BrowserRouter>
  );
}

export default App;
