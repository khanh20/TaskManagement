import { useDroppable } from "@dnd-kit/react";
import type { ReactNode } from "react";
import { CollisionPriority } from "@dnd-kit/abstract";
type Props = {
  id: number | string;
  children?: ReactNode;
  className?: string;
};
const Droppable = ({ id, children, className }: Props) => {
  const { isDropTarget, ref } = useDroppable({
    id,
    type: "column",
    accept: "item",
    collisionPriority: CollisionPriority.Low,
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
export default Droppable;
