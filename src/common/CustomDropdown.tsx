interface CustomDropdownProps {
  options?: string[];
  className?: string;
  name?: string;
  onchange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const CustomDropdown = (props: CustomDropdownProps) => {
  const { options, className, onchange, name } = props;
  return (
    <>
      <select
        name={name}
        className={
          className
            ? className
            : "border border-(--border) rounded-md px-3 py-2 w-full text-(--text) focus:outline-none focus:ring-2 focus:ring-(--accent) focus:border-(--accent)"
        }
        onChange={onchange}
      >
        {options?.map((data, key) => {
          return (
            <option key={key} value={data}>
              {data}
            </option>
          );
        })}
      </select>
    </>
  );
};

export default CustomDropdown;
