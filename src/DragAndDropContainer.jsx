import React from "react";
import DragAndDropItem from "./DragAndDropItem";

/**
 * Props:
 * - items: array of items [{id, label}]
 * - renderItem: function(item, onItemDrop) -> React element
 * - onDrop: function(event, draggedId) called when something is dropped on container itself
 */
export default function DragAndDropContainer({ items, renderItem, onDrop }) {
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData("text/plain");
    if (onDrop) onDrop(e, draggedId);
  };

  return (
    <div
      className="dnd-container"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {items.map((item) =>
        renderItem(item, onDrop) // just pass the handler when rendering
      )}
    </div>
  );
}
