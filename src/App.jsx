import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import PopNewCard from "./components/PopNewCard/PopNewCard";
import PopBrowse from "./components/PopBrowse/PopBrowse";
import Main from "./components/Main/Main";
import PopExit from "./components/PopExit/PopExit";
import { cardList } from "./data";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearTimeout(timerId);
    };
  }, []);

  return (
    <div className="wrapper">
      <PopExit />
      <PopNewCard />
      <PopBrowse />
      <Header />
      <Main cards={cardList} isLoading={isLoading} />
    </div>
  );
}

export default App;
