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
      onReception: (_e, receivedItemId) => {
        console.log("Apple received item:", receivedItemId);
      },
    },
    {
      id: "b",
      content: "Banana",
      onReception: (_e, receivedItemId) => {
        console.log("Banana received item:", receivedItemId);
      },
    },
    {
      id: "c",
      content: "Cucumber",
      onReception: (_e, receivedItemId) => {
        console.log("Cucumber received item:", receivedItemId);
      },
    },
    {
      id: "d",
      content: "Dragonfruit",
      onReception: (_e, receivedItemId) => {
        console.log("Dragonfruit received item:", receivedItemId);
      },
    },
  ]);

  const handleContainerReception = (_e, receivedItemId) => {
    // console.log(
    //   "The container has received the following dropped item:",
    //   receivedItemId
    // );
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
