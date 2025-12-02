import React, { useState, useContext } from "react";
import { DragContext } from "./DragAndDropContainer";

/**
 * This is the order the events get fired when moving items:
 * 1. onDragStart (called on the dragged item)
 * 2. onDragOver (looping call on the item below the dragged item)
 * 3. onDrop (called on the receiving item/target container)
 * 4. onDragEnd (called on the dragged item)
 */

// Item that can be dragged into a drag-and-drop container.
export default function DragAndDropItem({ itemId, children, onReception, ...rest }) {
  const [dragging, setDragging] = useState(false);
  const { draggedIdRef, targetIndexRef } = useContext(DragContext);

  const handleDragStart = () => {
    setDragging(true);
    draggedIdRef.current = itemId; // set self as the currently dragged item
  };

  const handleDragEnd = () => {
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    if (onReception && draggedIdRef) {
      onReception(e, draggedIdRef.current);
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
