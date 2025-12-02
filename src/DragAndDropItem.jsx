import React, { useState } from "react";

/**
 * Props:
 * - id: unique identifier
 * - children: renderable content
 * - onDrop: function(event, draggedId) called when something is dropped onto this item
 */
export default function DragAndDropItem({ id, children, onDrop, ...rest }) {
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
      className={`dnd-item ${dragging ? "dragging" : ""}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      data-id={id}
      {...rest}
    >
      {children}
    </div>
  );
}
