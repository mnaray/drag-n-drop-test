import React, { useState } from "react";
import DragAndDropContainer from "./DragAndDropContainer";
import DragAndDropItem from "./DragAndDropItem";

export default function ExampleApp() {
  const [items, setItems] = useState([
    { id: "a", label: "Apple" },
    { id: "b", label: "Banana" },
    { id: "c", label: "Cherry" },
  ]);

  const renderItem = (item) => (
    <DragAndDropItem id={item.id}>
      {item.label}
    </DragAndDropItem>
  );

  const handleContainerDrop = (e, draggedId) => {
    console.log("Dropped on container:", draggedId);
  };

  const handleItemDrop = (e, draggedId) => {
    console.log("Dropped on item:", draggedId);
  };

  return (
    <DragAndDropContainer
      items={items}
      renderItem={(item) =>
        React.cloneElement(renderItem(item), { onDrop: handleItemDrop })
      }
      onDrop={handleContainerDrop}
    />
  );
}
