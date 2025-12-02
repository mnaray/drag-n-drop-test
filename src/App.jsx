import React, { useState } from "react";
import DragAndDropContainer from "./components/drag-n-drop/DragAndDropContainer";
import DragAndDropItem from "./components/drag-n-drop/DragAndDropItem";
import "./style.css";

/**
 * Example with two containers. Parent owns both arrays and updates them when
 * items are moved between containers or reordered within a container.
 */
export default function ExampleApp() {
  const [leftItems, setLeftItems] = useState([
    { id: "a", label: "Apple" },
    { id: "b", label: "Banana" },
    { id: "c", label: "Cherry" },
  ]);

  const [rightItems, setRightItems] = useState([
    { id: "1", label: "One" },
    { id: "2", label: "Two" },
  ]);

  // Called when a drop occurs into a container (either onto item or empty space).
  // We use it for cross-container moves.
  const handleContainerDropFactory = (targetContainerId) => ({ dragged, from, to }) => {
    // dragged contains { id, fromContainerId, fromIndex } if set by the source
    if (!dragged) return;
    const draggedId = dragged.id;
    const fromContainer = from.containerId;
    const fromIndex = from.index;
    const toIndex = to.index;

    // If same container, onReorder handles it. So here handle cross-container only.
    if (fromContainer === targetContainerId) {
      return; // reorder already handled elsewhere
    }

    // Get source and destination lists & setters
    const containers = {
      left: { items: leftItems, set: setLeftItems },
      right: { items: rightItems, set: setRightItems },
    };

    const source = containers[fromContainer];
    const destination = containers[targetContainerId];

    // Basic guard
    if (!source || !destination) return;

    const sourceCopy = [...source.items];
    // find by id if index missing
    let removedIndex = fromIndex;
    if (removedIndex === null || removedIndex === undefined) {
      removedIndex = sourceCopy.findIndex((it) => it.id === draggedId);
    }
    if (removedIndex < 0) return;

    const [moved] = sourceCopy.splice(removedIndex, 1);

    // compute insertion index (clamp)
    const insertIndex = Math.max(0, Math.min(destination.items.length, toIndex));

    const destCopy = [...destination.items];
    destCopy.splice(insertIndex, 0, moved);

    // update both lists
    source.set(sourceCopy);
    destination.set(destCopy);
  };

  // When a container reports an internal reorder, parent receives the new ordered array
  const handleLeftReorder = (newList) => setLeftItems(newList);
  const handleRightReorder = (newList) => setRightItems(newList);

  // A minimal renderItem — returns a DragAndDropItem element
  const renderItem = (item) => (
    <DragAndDropItem>
      <div className="card-content">{item.label}</div>
    </DragAndDropItem>
  );

  return (
    <div style={{ display: "flex", gap: 20, padding: 20 }}>
      <div style={{ width: 300 }}>
        <h3>Left</h3>
        <DragAndDropContainer
          containerId="left"
          items={leftItems}
          renderItem={(item, idx) =>
            // You can attach item-specific onItemDrop handlers here if desired.
            React.cloneElement(renderItem(item), {
              // optional per-item onItemDrop
              onItemDrop: ({ dragged, target }) => {
                console.log("Dropped onto item in Left container:", { dragged, target });
              },
            })
          }
          onContainerDrop={handleContainerDropFactory("left")}
          onReorder={handleLeftReorder}
        />
      </div>

      <div style={{ width: 300 }}>
        <h3>Right</h3>
        <DragAndDropContainer
          containerId="right"
          items={rightItems}
          renderItem={(item, idx) =>
            React.cloneElement(renderItem(item), {
              onItemDrop: ({ dragged, target }) => {
                console.log("Dropped onto item in Right container:", { dragged, target });
              },
            })
          }
          onContainerDrop={handleContainerDropFactory("right")}
          onReorder={handleRightReorder}
        />
      </div>
    </div>
  );
}
