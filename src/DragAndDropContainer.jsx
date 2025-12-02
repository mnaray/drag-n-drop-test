import React, { useRef } from "react";

// Container that can receive and wrap drag-and-drop items.
export const DragContext = React.createContext();

export default function DragAndDropContainer({ children, onReception, ...rest }) {
  const draggedIdRef = useRef(null); // currently dragged item's ID
  const targetIndexRef = useRef(null); // currently targeted item's index

  const handleReception = (e) => {
    e.preventDefault();

    if (onReception) {
      onReception(e, draggedIdRef.current);
    }
  };

  return (
    <DragContext.Provider value={{ draggedIdRef, targetIndexRef }}>
      <div
        className="dnd-container"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleReception}
        {...rest}
      >
        {children}
      </div>
    </DragContext.Provider>
  );
}
