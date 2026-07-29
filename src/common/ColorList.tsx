import CustomRadio from "./CustomRadio";

interface colorProps {
    selectColor: string,
    handleColorChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    items: {
        value: string,
        name: string
    }
}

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
            className="hidden"
        />
    )
}
export default ColorList;