import { AiOutlineThunderbolt } from "react-icons/ai";
import { FaRegStar, FaSlidersH, FaUserPlus, FaUsers } from "react-icons/fa";
import { IoFilter } from "react-icons/io5";
import { LuPlug } from "react-icons/lu";
import Button from "./Button";
import ButtonIcon from "./ButtonIcon";

const NavBar = () => {
  return (
    <div className="w-full flex items-center justify-between bg-[#9c446e]">
      <div className="flex items-center gap-3 p-4">
        <span className="text-white font-bold">Tên dự án</span>
        <FaSlidersH className="text-white" />
      </div>
      <div className="flex items-center gap-6 p-4">
        <ButtonIcon
          icon={<LuPlug className="w-5 h-5" />}
          onClick={() => {}}
          description="Tiện ích bổ sung"
        />
        <ButtonIcon
          icon={<AiOutlineThunderbolt className="h-5 w-5" />}
          onClick={() => {}}
          description="Tự động hoá"
        />
        <ButtonIcon
          icon={<IoFilter className="h-5 w-5" />}
          onClick={() => {}}
          description="Thẻ lọc bảng"
        />
        <ButtonIcon
          icon={<FaRegStar className="h-5 w-5" />}
          onClick={() => {}}
          description="Đánh dấu bảng"
        />
        <ButtonIcon
          icon={<FaUsers className=" h-5 w-5" />}
          onClick={() => {}}
          description="Khả năng xem"
        />
        <Button
          title="Chia sẻ"
          icon={<FaUserPlus />}
          colorBg="bg-[white]"
          colorText="black"
        />
      </div>
    </div>
  );
};
export default NavBar;
