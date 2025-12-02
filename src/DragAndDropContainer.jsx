import React from "react";

// Container that can receive and wrap drag-and-drop items.
export default function DragAndDropContainer({ children, onDrop, ...rest }) {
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
      {...rest}
    >
      {children}
    </div>
  );
}
