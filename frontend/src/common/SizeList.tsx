import CustomButton from "./CustomButton"
import type { Size } from "../types/Common";

const StyleList = ({
	selectSize,
	handleSizeChange,
	items
}: Size) => {
	const { value, title } = items
	const isSelected = selectSize.toLowerCase() === value.toLowerCase();

	return (
		<CustomButton
			className={`${isSelected ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"} h-11 w-full rounded-full border px-5 text-[13px] font-medium whitespace-nowrap transition-all duration-200`}
			type="button"
			title={title}
			onClick={() => handleSizeChange(value)}
		/>
	)
}

export default StyleList
