import { Input } from "antd";
const { Search } = Input;
const SearchComponent = () => {
  return (
    <div className="w-full">
      <Input.Search placeholder="Search..." allowClear />
    </div>
  );
};
export default SearchComponent;
