import { __ } from "@wordpress/i18n";
import {
	useBlockProps,
	RichText,
	InspectorControls,
	PanelColorSettings,
} from "@wordpress/block-editor";
import {
	PanelBody,
	RangeControl,
	ToggleControl,
	SelectControl,
} from "@wordpress/components";
import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const {
		content,
		fontSize,
		textColor,
		bgColor,
		showBorder,
		borderStyle,
		borderRadius,
	} = attributes;
	const blockProps = useBlockProps({
		style: {
			fontSize: fontSize + "px",
			color: textColor,
			backgroundColor: bgColor,
			border: showBorder ? `2px ${borderStyle} ${textColor}` : "none",
			borderRadius: borderRadius + "px",
		},
	});
	return (
		<>
			{/* You can add advanced settings panels here using InspectorControls */}
			<InspectorControls>
				{/* TEXT SETTINGS */}
				<PanelBody title="Text Settings" initialOpen={true}>
					<RangeControl
						label="Font Size"
						value={fontSize}
						onChange={(value) => setAttributes({ fontSize: value })}
					/>
					{/* COLOR SETTINGS */}
					<PanelColorSettings
						title="Color Setting"
						colorSettings={[
							{
								label: "Text Color",
								value: textColor,
								onChange: (value) => setAttributes({ textColor: value }),
							},
							{
								label: "Background Color",
								value: bgColor,
								onChange: (c) => setAttributes({ bgColor: c }),
							},
						]}
					/>
				</PanelBody>
				{/* BORDER SETTINGS */}
				<PanelBody title="Border Settings" initialOpen={false}>
					<ToggleControl
						label="Show Border"
						checked={showBorder}
						onChange={(value) => setAttributes({ showBorder: value })}
					/>
					{showBorder && (
						<>
							<SelectControl
								label="Border Style"
								value={attributes.borderStyle}
								options={[
									{ label: "Solid", value: "solid" },
									{ label: "Dashed", value: "dashed" },
									{ label: "Dotted", value: "dotted" },
								]}
								onChange={(value) => setAttributes({ borderStyle: value })}
							/>
							<RangeControl
								label="Border Radius"
								min={0}
								max={50}
								value={borderRadius}
								onChange={(v) => setAttributes({ borderRadius: v })}
							/>
						</>
					)}
				</PanelBody>
			</InspectorControls>
			<div {...blockProps}>
				<RichText
					tagName="p"
					value={content}
					onChange={(v) => setAttributes({ content: v })}
					placeholder="Type text here..."
				/>
			</div>
		</>
	);
}
