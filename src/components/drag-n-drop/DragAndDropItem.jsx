import React, { useState, useRef } from "react";

/**
 * Props:
 * - id: unique identifier (string|number)
 * - children: renderable content
 * - onItemDrop: function(draggedPayload) -> called when *something* is dropped onto this item
 *
 * Additional props injected by containers:
 * - containerId (optional) - id of container that rendered this item (string)
 * - index (optional) - index in the container (number)
 *
 * This component is intentionally tiny: it manages visual dragging state and
 * exposes the native drag events. It expects the container to provide the
 * dataTransfer payload via the dragstart handler (we inject that from container).
 */
export default function DragAndDropItem(props) {
  const {
    id,
    children,
    onItemDrop, // called when a drop happens ON THIS item
    className = "",
    // containerId/index will be injected by the container via cloneElement
    containerId,
    index,
    ...rest
  } = props;

  const [isDragging, setIsDragging] = useState(false);
  const nodeRef = useRef(null);

  function handleDragStart(e) {
    setIsDragging(true);

    // The container is responsible for writing a JSON payload into dataTransfer.
    // But just in case the caller didn't, include a minimal fallback.
    // Prefer application/json if available.
    const fallback = JSON.stringify({
      id,
      fromContainerId: containerId ?? null,
      fromIndex: typeof index === "number" ? index : null,
    });

    try {
      // Many browsers limit the allowed MIME types; text/plain is safest fallback,
      // but we will set both: application/json and text/plain.
      e.dataTransfer.setData("application/json", fallback);
    } catch (err) {
      // some older browsers may throw — still set text/plain
    }
    e.dataTransfer.setData("text/plain", fallback);

    // Let the effect be "move" by default
    try {
      e.dataTransfer.effectAllowed = "move";
    } catch (err) {}
  }

  function handleDragEnd(e) {
    setIsDragging(false);
    // nothing else — container and parent handle state changes via drop handlers
  }

  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();

    // read dragged payload (we expect JSON in application/json or text/plain)
    let raw = null;
    try {
      raw = e.dataTransfer.getData("application/json");
    } catch (err) {
      raw = e.dataTransfer.getData("text/plain");
    }

    let payload = null;
    try {
      payload = raw ? JSON.parse(raw) : null;
    } catch (err) {
      payload = { raw };
    }

    if (typeof onItemDrop === "function") {
      // Call the target item's onItemDrop with the dragged payload and contextual info
      onItemDrop({
        dragged: payload,
        target: { id, containerId, index },
        nativeEvent: e,
      });
    }
  }

  function handleDragOver(e) {
    // allow drop onto this item
    e.preventDefault();
    // do not set dropEffect here — the drop target is determining allowed action
  }

  const classes = `dnd-item ${
    isDragging ? "dragging" : ""
  } ${className}`.trim();

  return (
    <div
      ref={nodeRef}
      className={classes}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      data-item-id={id}
      data-container-id={containerId}
      data-index={index}
      {...rest}
    >
      {children}
    </div>
  );
}
