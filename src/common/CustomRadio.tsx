interface customRadioProps {
  name: string,
  value: string,
  label?: boolean,
  labelText?: string,
  checked?: boolean,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  className?: string
}

const CustomRadio = ({ name, value, checked, onChange, className }: customRadioProps) => {

  return (
    <>
      <label>
        <input type="radio" name={name} value={value} checked={checked} onChange={onChange}
          className={className}
          style={{ accentColor: value }}
        />
        <span
          className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 peer-checked:border-black"
          style={{ backgroundColor: value }}
        >
          {checked && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="3.5"
              stroke={value === "#F5F5F5" ? "#000000" : "#FFFFFF"} // Dynamic color stroke
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          )}
        </span>
      </label>
    </>
  );

};

export default CustomRadio;