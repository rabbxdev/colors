// @rabbx/colors - ESM
const p = globalThis.process || {}
const argv = p.argv || []
const env = p.env || {}

const isColorSupported =
	!(!!env.NO_COLOR || argv.includes("--no-color")) &&
	(!!env.FORCE_COLOR || argv.includes("--color") || p.platform === "win32" || ((p.stdout || {}).isTTY && env.TERM!== "dumb") ||!!env.CI)

const formatter = (open, close, replace = open) =>
	input => {
		const string = "" + input
		const index = string.indexOf(close, open.length)
		return ~index? open + replaceClose(string, close, replace, index) + close : open + string + close
	}

const replaceClose = (string, close, replace, index) => {
	let result = "", cursor = 0
	do {
		result += string.substring(cursor, index) + replace
		cursor = index + close.length
		index = string.indexOf(close, cursor)
	} while (~index)
	return result + string.substring(cursor)
}

const codes = {
	reset: ["\x1b[0m", "\x1b[0m"],
	bold: ["\x1b[1m", "\x1b[22m", "\x1b[22m\x1b[1m"],
	dim: ["\x1b[2m", "\x1b[22m", "\x1b[22m\x1b[2m"],
	italic: ["\x1b[3m", "\x1b[23m"],
	underline: ["\x1b[4m", "\x1b[24m"],
	inverse: ["\x1b[7m", "\x1b[27m"],
	hidden: ["\x1b[8m", "\x1b[28m"],
	strikethrough: ["\x1b[9m", "\x1b[29m"],

	black: ["\x1b[30m", "\x1b[39m"],
	red: ["\x1b[31m", "\x1b[39m"],
	green: ["\x1b[32m", "\x1b[39m"],
	yellow: ["\x1b[33m", "\x1b[39m"],
	blue: ["\x1b[34m", "\x1b[39m"],
	magenta: ["\x1b[35m", "\x1b[39m"],
	cyan: ["\x1b[36m", "\x1b[39m"],
	white: ["\x1b[37m", "\x1b[39m"],
	gray: ["\x1b[90m", "\x1b[39m"],

	bgBlack: ["\x1b[40m", "\x1b[49m"],
	bgRed: ["\x1b[41m", "\x1b[49m"],
	bgGreen: ["\x1b[42m", "\x1b[49m"],
	bgYellow: ["\x1b[43m", "\x1b[49m"],
	bgBlue: ["\x1b[44m", "\x1b[49m"],
	bgMagenta: ["\x1b[45m", "\x1b[49m"],
	bgCyan: ["\x1b[46m", "\x1b[49m"],
	bgWhite: ["\x1b[47m", "\x1b[49m"],

	blackBright: ["\x1b[90m", "\x1b[39m"],
	redBright: ["\x1b[91m", "\x1b[39m"],
	greenBright: ["\x1b[92m", "\x1b[39m"],
	yellowBright: ["\x1b[93m", "\x1b[39m"],
	blueBright: ["\x1b[94m", "\x1b[39m"],
	magentaBright: ["\x1b[95m", "\x1b[39m"],
	cyanBright: ["\x1b[96m", "\x1b[39m"],
	whiteBright: ["\x1b[97m", "\x1b[39m"],

	bgBlackBright: ["\x1b[100m", "\x1b[49m"],
	bgRedBright: ["\x1b[101m", "\x1b[49m"],
	bgGreenBright: ["\x1b[102m", "\x1b[49m"],
	bgYellowBright: ["\x1b[103m", "\x1b[49m"],
	bgBlueBright: ["\x1b[104m", "\x1b[49m"],
	bgMagentaBright: ["\x1b[105m", "\x1b[49m"],
	bgCyanBright: ["\x1b[106m", "\x1b[49m"],
	bgWhiteBright: ["\x1b[107m", "\x1b[49m"],
}

// 1. Create empty colors object first
const colors = {}

// 2. Build base functions and put them in colors
for (const key in codes) {
	const [open, close, replace] = codes[key]
	colors[key] = isColorSupported
	? formatter(open, close, replace)
	: String
}

// 3. Now define create() that can reference the filled colors object
function create(open, close) {
	function fn(str) {
		return isColorSupported? `\x1b[${open}m${str}\x1b[${close}m` : str
	}
	Object.assign(fn, colors)
	return fn
}

// 4. Add RGB/HEX/256 - these use create() after colors is filled
colors.rgb = (r, g, b) => create(`38;2;${r};${g};${b}`, 39)
colors.bgRgb = (r, g, b) => create(`48;2;${r};${g};${b}`, 49)
colors.hex = hex => {
	const h = hex.replace('#', '')
	const r = parseInt(h.substring(0, 2), 16)
	const g = parseInt(h.substring(2, 4), 16)
	const b = parseInt(h.substring(4, 6), 16)
	return colors.rgb(r, g, b)
}
colors.bgHex = hex => {
	const h = hex.replace('#', '')
	const r = parseInt(h.substring(0, 2), 16)
	const g = parseInt(h.substring(2, 4), 16)
	const b = parseInt(h.substring(4, 6), 16)
	return colors.bgRgb(r, g, b)
}
colors.ansi256 = n => create(`38;5;${n}`, 39)
colors.bgAnsi256 = n => create(`48;5;${n}`, 49)
colors.isColorSupported = isColorSupported

// 5. Update base functions to also have chaining
for (const key in codes) {
	Object.assign(colors[key], colors)
}

export const {
	isColorSupported: isColorSupported_,
	reset, bold, dim, italic, underline, inverse, hidden, strikethrough,
	black, red, green, yellow, blue, magenta, cyan, white, gray,
	blackBright, redBright, greenBright, yellowBright, blueBright, magentaBright, cyanBright, whiteBright,
	bgBlack, bgRed, bgGreen, bgYellow, bgBlue, bgMagenta, bgCyan, bgWhite,
	bgBlackBright, bgRedBright, bgGreenBright, bgYellowBright, bgBlueBright, bgMagentaBright, bgCyanBright, bgWhiteBright,
	rgb, bgRgb, hex, bgHex, ansi256, bgAnsi256
} = colors

export default colors
export const createColors = () => colors