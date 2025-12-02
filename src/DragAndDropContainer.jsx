import React from "react";

// Container that can receive and wrap drag-and-drop items.
export default function DragAndDropContainer({ children, onReception, ...rest }) {
  const handleReception = (e) => { // handle event of an item being dropped into the container
    e.preventDefault();
    const draggedId = e.dataTransfer.getData("text/plain");
    if (onReception) onReception(e, draggedId);
  };

  return (
    <div
      className="dnd-container"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleReception}
      {...rest}
    >
      {children}
    </div>
  );
}
