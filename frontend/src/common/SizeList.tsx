import CustomButton from "./CustomButton"
import type { Size } from "../types/Common";

const StyleList = ({
	selectSize,
	handleSizeChange,
	items
}: Size) => {
	const { value } = items

	return (
		<>
			<CustomButton
				className={`${selectSize === value ? 'bg-[#000] text-[#fff]' : 'bg-[#F0F0F0] text-[#000]'} px-6 rounded-[62px] h-[46px] w-full flex items-center justify-center text-[14px]`}
				type="button"
				title={value}
				onClick={() => handleSizeChange(value)}
			/>
		</>
	)
}

export default StyleList
