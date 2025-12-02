import React, { useState } from "react";

// Item that can be dragged into a drag-and-drop container.
export default function DragAndDropItem({ itemId, children, onDrop, ...rest }) {
  const [dragging, setDragging] = useState(false);

  const handleDragStart = (e) => {
    setDragging(true);
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragEnd = () => setDragging(false);
  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (e) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData("text/plain");
    if (onDrop) onDrop(e, draggedId);
  };

  return (
    <div
      className="dnd-item"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={e => e.preventDefault()}
      onDrop={handleDrop}
      data-id={itemId}
      {...rest}
    >
      {children}
    </div>
  );
}
