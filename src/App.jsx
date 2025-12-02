import React, { useState } from "react";
import DragAndDropContainer from "./DragAndDropContainer";
import DragAndDropItem from "./DragAndDropItem";
import "./style.css";
import "./App.css";

export default function ExampleApp() {
  const [items, setItems] = useState([
    {
      id: "a",
      content: "Apple",
      onDrop: (_e, draggedId) => {
        console.log("Apple was dropped on:", draggedId);
      },
    },
    {
      id: "b",
      content: "Banana",
      onDrop: (_e, draggedId) => {
        console.log("Banana was dropped on:", draggedId);
      },
    },
    {
      id: "c",
      content: "Cucumber",
      onDrop: (_e, draggedId) => {
        console.log("Cucumber was dropped on:", draggedId);
      },
    },
    {
      id: "d",
      content: "Dragonfruit",
      onDrop: (_e, draggedId) => {
        console.log("Dragonfruit was dropped on:", draggedId);
      },
    },
  ]);

  const handleContainerReception = (_e, draggedId) => {
    console.log(
      "The container has received the following dropped item:",
      draggedId
    );
  };

  return (
    <DragAndDropContainer onReception={handleContainerReception}>
      {items.map((item) => {
        return (
          <DragAndDropItem key={item.id} itemId={item.id} onDrop={item.onDrop}>
            {item.content}
          </DragAndDropItem>
        );
      })}
    </DragAndDropContainer>
  );
}
