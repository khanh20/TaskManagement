import { CgClose } from "react-icons/cg";
import ButtonIcon from "./ButtonIcon";

type ActionItem = {
  key: number;
  nameItem: string;
  onClick?: () => void;
};

type Props = {
  items: ActionItem[];
  onClose?: () => void;
};

const ModalBase = ({ items, onClose }: Props) => {
  return (
    <div className="bg-white flex w-40 flex-col rounded-xl p-2 absolute left-10 -top-4 z-30">
      <div className="flex items-center justify-between ">
        <span className="font-bold">Thao tác</span>
        <ButtonIcon
          icon={<CgClose className="text-black" />}
          onClick={onClose}
        ></ButtonIcon>
      </div>
      <div>
        {items.map((item) => (
          <div
            className="cursor-pointer pl-3 hover:bg-gray-100 p-1 rounded-sm"
            key={item.key}
            onClick={() => {
              if (item && item.onClick) {
                item.onClick();
              }
            }}
          >
            {item.nameItem}
          </div>
        ))}
      </div>
    </div>
  );
};
export default ModalBase;
