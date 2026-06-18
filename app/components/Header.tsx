import { FaTrello } from "react-icons/fa";
import SearchComponent from "./Search";
import Button from "./Button";
import { IoMdHelpCircleOutline, IoMdVolumeHigh } from "react-icons/io";
import { PiBellSimpleRingingBold } from "react-icons/pi";
import { MdAccountCircle } from "react-icons/md";
import { Link } from "react-router";
import ButtonIcon from "./ButtonIcon";

const Header = () => {
  return (
    <div className="bg-[#7d2650] p-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 cursor-pointer">
        <FaTrello className="w-6 h-6 text-white " />
        <span className="text-2xl font-bold text-white">Trello</span>
      </Link>
      <div className="flex items-center gap-4 w-1/2">
        <SearchComponent />
        <Button title="Tạo mới" colorBg="bg-[#975173]" colorText="text-white" />
      </div>
      <div className="flex items-center gap-4 text-white">
        <ButtonIcon
          icon={<IoMdVolumeHigh className="w-6 h-6" />}
          onClick={() => {}}
          description="Chia sẻ cảm nghĩ về Trello"
        />
        <ButtonIcon
          icon={<PiBellSimpleRingingBold className="w-6 h-6" />}
          onClick={() => {}}
          description="Thông báo"
        />
        <ButtonIcon
          icon={<IoMdHelpCircleOutline className="w-6 h-6" />}
          onClick={() => {}}
          description="Thông tin"
        />
        <ButtonIcon
          icon={<MdAccountCircle className="w-6 h-6" />}
          onClick={() => {}}
          description="Tài khoản "
        />
      </div>
    </div>
  );
};
export default Header;
