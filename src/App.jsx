import React, { useState } from "react";
import catalogData from "./data/catalog.json";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";

function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedItem(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app">
      {selectedItem ? (
        <DetailPage
          item={selectedItem}
          onBack={handleBack}
          allItems={catalogData}
          onSelectItem={handleSelectItem}
        />
      ) : (
        <HomePage items={catalogData} onSelectItem={handleSelectItem} />
      )}
    </div>
  );
}

export default App;
