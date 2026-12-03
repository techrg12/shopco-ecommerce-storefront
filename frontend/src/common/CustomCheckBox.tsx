import type { CheckBoxProps } from "../types/Common";

const CustomCheckBox = ({
  checked,
  onChange,
  name,
  error
}: CheckBoxProps
) => {
  return (
    <>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="size-[18px] cursor-pointer rounded-md accent-ink"
      />
      {error && <p className="text-[13px] text-accent">{error}</p>}
    </>
  );

};

export default CustomCheckBox;
