import React from "react";

/**
 * Props:
 * - children: draggable items
 * - onDrop: function(event, draggedId) called when something is dropped on the container itself
 */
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
