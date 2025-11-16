import { useBlockProps, RichText } from "@wordpress/block-editor";
export default function save({ attributes }) {
	const {
		content,
		fontSize,
		textColor,
		bgColor,
		showBorder,
		borderStyle,
		borderRadius,
	} = attributes;
	return (
		<RichText.Content
			{...useBlockProps.save({
				style: {
					color: textColor,
					fontSize: fontSize + "px",
					backgroundColor: bgColor,
					border: showBorder ? `2px ${borderStyle} ${textColor}` : "none",
					borderRadius: borderRadius + "px",
				},
			})}
			tagName="p"
			value={content}
		/>
	);
}
