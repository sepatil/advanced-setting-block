<?php
// This file is generated. Do not modify it manually.
return array(
	'advanced-settings-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/advanced-settings-block',
		'version' => '0.1.0',
		'title' => 'Advanced Settings Block',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'content' => array(
				'type' => 'string',
				'source' => 'html',
				'selector' => 'p'
			),
			'fontSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#000'
			),
			'bgColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'showBorder' => array(
				'type' => 'boolean',
				'default' => false
			),
			'borderStyle' => array(
				'type' => 'string',
				'default' => 'solid'
			),
			'borderRadius' => array(
				'type' => 'number',
				'default' => 0
			)
		),
		'textdomain' => 'advanced-settings-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
