import React, { useRef } from "react";

// Container that can receive and wrap drag-and-drop items.
export const DragContext = React.createContext();

export default function DragAndDropContainer({ children, onReception, ...rest }) {
  const draggedIdRef = useRef(null);

  const handleReception = (e) => {
    e.preventDefault();

    if (onReception) {
      onReception(e, draggedIdRef.current);
    }

    draggedIdRef.current = null;
  };

  return (
    <DragContext.Provider value={draggedIdRef}>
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
