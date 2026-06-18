type Props = {
  icon: React.ReactNode;
  onClick?: () => void;
  description?: string;
};
const ButtonIcon = ({ icon, onClick, description }: Props) => {
  return (
    <div className="group relative">
      <button
        type="button"
        className="cursor-pointer rounded-sm p-1 text-white hover:bg-[#d3c4cb4f]"
        onClick={onClick}
      >
        {icon}
      </button>
      <div
        className={`${description?.trim() ? "group-hover:block" : "hidden"} hidden z-10 text-white text-xs -left-1.5 absolute p-2 rounded-md bg-black`}
      >
        {description}
      </div>
    </div>
  );
};
export default ButtonIcon;
