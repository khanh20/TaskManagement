import { useSortable } from "@dnd-kit/react/sortable";
import type { ReactNode } from "react";
import { CollisionPriority } from "@dnd-kit/abstract";

const Sortable = ({
  id,
  children,
  index,
  type = "item",
  accept = ["item"],
  className = "",
}: {
  id: number | string;
  children: ReactNode;
  index: number;
  type?: string;
  accept?: string | string[];
  className?: string;
}) => {
  const { ref, isDragging } = useSortable({
    id,
    index,
    type,
    collisionPriority: CollisionPriority.Low,
    accept,
  });

  return (
    <div
      ref={ref}
      className={`${className} ${isDragging ? "opacity-40 transition-transform ease-in-out rotate-5" : ""}`}
    >
      {children}
    </div>
  );
};

export default Sortable;
