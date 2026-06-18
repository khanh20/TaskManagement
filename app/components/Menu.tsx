import { useState } from "react";
import { CiViewTable } from "react-icons/ci";
import { GrPlan } from "react-icons/gr";
import { MdOutlineTableView } from "react-icons/md";
import { SlEnvolopeLetter } from "react-icons/sl";

const Menu = () => {
  const [selected, setSelected] = useState("table");
  return (
    <div className="flex items-center justify-center">
      <div className="bg-white px-4 py-2 rounded-xl flex items-center gap-4 fixed bottom-5 ">
        <div
          className={`flex items-center font-medium gap-2 cursor-pointer hover:bg-gray-200 rounded-md px-2 py-1 ${selected === "inbox" ? "bg-blue-50 text-blue-500" : ""}`}
          onClick={() => setSelected("inbox")}
        >
          <SlEnvolopeLetter />
          <span>Hộp thư đến </span>
        </div>
        <div
          className={`flex items-center font-medium gap-2 cursor-pointer hover:bg-gray-200 rounded-md px-2 py-1 ${selected === "plan" ? "bg-blue-50 text-blue-500" : ""}`}
          onClick={() => setSelected("plan")}
        >
          <GrPlan />
          <span>Trình lập kế hoạch </span>
        </div>
        <div
          className={`flex items-center font-medium gap-2 cursor-pointer hover:bg-gray-200 rounded-md px-2 py-1 ${selected === "table" ? "bg-blue-50 text-blue-500" : ""}`}
          onClick={() => setSelected("table")}
        >
          <CiViewTable />
          <span>Bảng thông tin</span>
        </div>
        <div className="text-gray-300">|</div>
        <div
          className={`flex items-center font-medium gap-2 cursor-pointer hover:bg-gray-200 rounded-md px-2 py-1 ${selected === "view" ? "bg-blue-50 text-blue-500" : ""}`}
          onClick={() => setSelected("view")}
        >
          <MdOutlineTableView />
          <span>Chuyển đổi các bảng</span>
        </div>
      </div>
    </div>
  );
};
export default Menu;
