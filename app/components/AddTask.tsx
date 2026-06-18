import { FaPlus } from "react-icons/fa";
type Props = {
  onClick: () => void;
  hidden?: boolean;
};
const AddTask = ({ onClick, hidden }: Props) => {
  if (hidden) {
    return null;
  }
  return (
    <div
      className="bg-[#d981ab] flex items-center h-min text-white py-3.5 rounded-md gap-2 cursor-pointer hover:bg-[#d6799d] px-2 min-w-68 w-68 shrink-0"
      onClick={onClick}
    >
      <FaPlus />
      <span>Thêm danh sách khác</span>
    </div>
  );
};
export default AddTask;
