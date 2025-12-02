import React, { useCallback } from "react";
import { cloneElement, isValidElement } from "react";

/**
 * Props:
 * - items: array of data items (parent-owned)
 * - renderItem: function(item, index) -> ReactElement (should return a <DragAndDropItem />)
 * - onContainerDrop: function({ dragged, from, to }) -> called whenever a drop happens into this container
 * - onReorder: function(newItemsArray) -> when an item is reordered inside the *same* container
 * - containerId (optional) - friendly id for this container (string)
 *
 * IMPORTANT: This component does NOT mutate items. It computes the desired new order and
 * surfaces it via onReorder or onContainerDrop so the parent can update the items prop.
 */
export default function DragAndDropContainer({
  items = [],
  renderItem,
  onContainerDrop,
  onReorder,
  className = "",
  containerId = null,
  style = {},
  ...rest
}) {
  // Helper: extract the JSON payload from dataTransfer safely
  const readDraggedPayload = (dataTransfer) => {
    let raw = null;
    try {
      raw =
        dataTransfer.getData("application/json") ||
        dataTransfer.getData("text/plain");
    } catch (err) {
      raw = dataTransfer.getData("text/plain");
    }
    try {
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return { raw };
    }
  };

  // Compute drop index:
  // If dropping over an item, we'll decide whether to insert before or after based on pointer Y
  const computeDropIndex = (event) => {
    const containerNode = event.currentTarget;
    // Find closest item element under pointer
    const possible = document.elementFromPoint(event.clientX, event.clientY);
    if (!possible) return items.length;

    const itemNode = possible.closest(".dnd-item");
    if (!itemNode || !containerNode.contains(itemNode)) {
      // dropped on empty space in this container -> append
      return items.length;
    }

    const idxAttr = itemNode.getAttribute("data-index");
    const targetIndex = idxAttr !== null ? Number(idxAttr) : items.length;

    // Decide before/after
    const rect = itemNode.getBoundingClientRect();
    const halfway = rect.top + rect.height / 2;
    const insertAfter = event.clientY > halfway;

    return insertAfter ? targetIndex + 1 : targetIndex;
  };

  const handleDragOver = (e) => {
    // must preventDefault to allow dropping
    e.preventDefault();
    // can set dropEffect if desired; keep browser default
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const dragged = readDraggedPayload(e.dataTransfer);
    const toIndex = computeDropIndex(e);

    const to = { containerId, index: toIndex };

    // If the dragged payload contains fromContainerId and fromIndex, we can check same-container
    const from = {
      containerId: dragged?.fromContainerId ?? null,
      index: typeof dragged?.fromIndex === "number" ? dragged.fromIndex : null,
    };

    // Notify the container-level callback
    if (typeof onContainerDrop === "function") {
      onContainerDrop({ dragged, from, to, nativeEvent: e });
    }

    // If this is a reorder inside the same container -> compute new ordering and call onReorder
    if (from.containerId === containerId && typeof from.index === "number") {
      // No mutation: create new array and surface to parent
      if (typeof onReorder === "function") {
        const oldIndex = from.index;
        const newIndex = toIndex;

        // If dropping after removal shifts index, adjust
        let adjustedNewIndex = newIndex;
        // If removing earlier in array and inserting after, the target index reduces by 1 after removal,
        // but the simplest approach is to remove then insert at the computed position considering the removal.
        const next = [...items];
        const [removed] = next.splice(oldIndex, 1);
        // clamp insertion index
        const clamped = Math.max(
          0,
          Math.min(
            next.length,
            adjustedNewIndex > oldIndex
              ? adjustedNewIndex - 1
              : adjustedNewIndex
          )
        );
        next.splice(clamped, 0, removed);

        onReorder(next);
      }
    }
    // For cross-container moves, parent should react to onContainerDrop and update arrays.
  };

  // We will render each item using renderItem and inject a few props into the returned element
  const rendered = items.map((item, index) => {
    const el = renderItem(item, index);
    if (!isValidElement(el)) {
      console.warn(
        "renderItem must return a valid React element (DragAndDropItem).",
        el
      );
      return null;
    }

    // clone and inject identifying/context props and a local onItemDrop handler (for when
    // a drop occurs specifically ON this item).
    return cloneElement(el, {
      key: el.key ?? item.id ?? index,
      id: item.id,
      containerId,
      index,
      // Provide a lightweight onItemDrop that simply calls the child's provided onItemDrop
      // (if it exists) and also notifies the container's onContainerDrop as required.
      onItemDrop: (payload) => {
        // First: if the element itself provided an onItemDrop prop, call it.
        if (typeof el.props.onItemDrop === "function") {
          el.props.onItemDrop(payload);
        }
        // Also notify container-level callback (this keeps behavior consistent)
        if (typeof onContainerDrop === "function") {
          // payload.dragged already contains dragged item; compute to index based on payload.target.index
          const dragged = payload.dragged;
          const toIndex = payload.target?.index ?? index;
          const to = { containerId, index: toIndex };
          const from = {
            containerId: dragged?.fromContainerId ?? null,
            index:
              typeof dragged?.fromIndex === "number" ? dragged.fromIndex : null,
          };
          onContainerDrop({ dragged, from, to, viaItem: true });
        }

        // If drop happened onto an item inside same container, we may want to reorder
        const dragged = payload.dragged;
        const from = {
          containerId: dragged?.fromContainerId ?? null,
          index:
            typeof dragged?.fromIndex === "number" ? dragged.fromIndex : null,
        };
        if (
          from.containerId === containerId &&
          typeof from.index === "number"
        ) {
          if (typeof onReorder === "function") {
            // Move to this index (inserting before the item this was dropped on)
            const oldIndex = from.index;
            let targetIndex = index;
            // If oldIndex < targetIndex and we're removing earlier, the insertion index reduces by 1
            const next = [...items];
            const [removed] = next.splice(oldIndex, 1);
            const clamped = Math.max(
              0,
              Math.min(
                next.length,
                oldIndex < targetIndex ? targetIndex - 1 : targetIndex
              )
            );
            next.splice(clamped, 0, removed);
            onReorder(next);
          }
        }
      },
    });
  });

  const classes = `dnd-container ${className}`.trim();

  return (
    <div
      className={classes}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      data-container-id={containerId}
      style={{
        minHeight: 40,
        padding: 8,
        border: "1px dashed #ccc",
        borderRadius: 6,
        background: "white",
        ...style,
      }}
      {...rest}
    >
      {rendered}
    </div>
  );
}
