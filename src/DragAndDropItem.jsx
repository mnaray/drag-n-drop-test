import React, { useState, useContext } from "react";
import { DragContext } from "./DragAndDropContainer";

// Item that can be dragged into a drag-and-drop container.
export default function DragAndDropItem({ itemId, children, onDrop, ...rest }) {
  const [dragging, setDragging] = useState(false);
  const draggedIdRef = useContext(DragContext);

  const handleDragStart = () => {
    setDragging(true);
    draggedIdRef.current = itemId; // set self as the currently dragged item
  };

  const handleDragEnd = () => {
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    if (onDrop && draggedIdRef) {
      onDrop(e, draggedIdRef.current);
    }

    // setting the draggedIdRef to null after drop gets handled in the container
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
