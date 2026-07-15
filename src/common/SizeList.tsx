import CustomButton from "./CustomButton"

interface size {
	selectSize: string,
	handleSizeChange: (title: string) => void,
	items: {
		value: string,
		title: string,
	}
}

const StyleList = ({
	selectSize,
	handleSizeChange,
	items
}: size) => {
	const { title } = items

	return (
		<>
			<CustomButton
				className={`${selectSize === title ? 'bg-[#000] text-[#fff]' : 'bg-[#F0F0F0] text-[#000]'} px-6 rounded-[62px] h-[46px] w-full flex items-center text-[14px]`}
				type="button"
				title={title}
				onClick={() => handleSizeChange(title)}
			/>
		</>
	)
}

export default StyleList
