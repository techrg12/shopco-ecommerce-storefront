const COLOR_NAMES: Record<string, string> = {
    "#000000": "Black",
    "#727478": "Grey",
    "#F5F5F5": "White",
    "#B9B4B4": "Stone",
    "#014533": "Forest",
    "#F50606": "Red",
    "#994500": "Brown",
    "#C90B0B": "Crimson",
    "#F5DD06": "Yellow",
    "#00C12B": "Green",
};

export const getColorName = (hex: string) => COLOR_NAMES[hex.toUpperCase()] ?? hex;
