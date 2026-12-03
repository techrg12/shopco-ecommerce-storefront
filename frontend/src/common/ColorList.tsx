import CustomRadio from "./CustomRadio";
import type { colorProps } from "../types/Common";

const ColorList = ({
    selectColor,
    handleColorChange,
    items
}: colorProps) => {
    const { name, value } = items
    return (
        <CustomRadio
            name={name}
            value={value}
            checked={selectColor === items.value}
            onChange={handleColorChange}
            className="sr-only"
        />
    )
}
export default ColorList;
