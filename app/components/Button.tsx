type Props = {
  title?: string;
  colorBg?: string;
  colorText?: string;
  loading?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
};

const Button = ({
  title,
  colorBg,
  colorText,
  loading,
  icon,
  onClick,
  disabled,
}: Props) => {
  return (
    <button
      className={`${colorBg} ${colorText} inline-flex shrink-0 items-center justify-center gap-2 rounded-sm px-4 py-1 font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 w-fit`}
      disabled={loading}
      onClick={onClick}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {title}
    </button>
  );
};
export default Button;
