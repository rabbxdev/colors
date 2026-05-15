declare namespace colors {
  type ColorFn = {
    (text: string | number | boolean): string;
    reset: ColorFn;
    bold: ColorFn;
    dim: ColorFn;
    italic: ColorFn;
    underline: ColorFn;
    inverse: ColorFn;
    hidden: ColorFn;
    strikethrough: ColorFn;

    black: ColorFn;
    red: ColorFn;
    green: ColorFn;
    yellow: ColorFn;
    blue: ColorFn;
    magenta: ColorFn;
    cyan: ColorFn;
    white: ColorFn;
    gray: ColorFn;

    blackBright: ColorFn;
    redBright: ColorFn;
    greenBright: ColorFn;
    yellowBright: ColorFn;
    blueBright: ColorFn;
    magentaBright: ColorFn;
    cyanBright: ColorFn;
    whiteBright: ColorFn;

    bgBlack: ColorFn;
    bgRed: ColorFn;
    bgGreen: ColorFn;
    bgYellow: ColorFn;
    bgBlue: ColorFn;
    bgMagenta: ColorFn;
    bgCyan: ColorFn;
    bgWhite: ColorFn;

    bgBlackBright: ColorFn;
    bgRedBright: ColorFn;
    bgGreenBright: ColorFn;
    bgYellowBright: ColorFn;
    bgBlueBright: ColorFn;
    bgMagentaBright: ColorFn;
    bgCyanBright: ColorFn;
    bgWhiteBright: ColorFn;

    rgb: (r: number, g: number, b: number) => ColorFn;
    bgRgb: (r: number, g: number, b: number) => ColorFn;
    hex: (hex: string) => ColorFn;
    bgHex: (hex: string) => ColorFn;
    ansi256: (n: number) => ColorFn;
    bgAnsi256: (n: number) => ColorFn;
  };

  interface Colors extends ColorFn {
    isColorSupported: boolean;
  }

  export function createColors(enabled?: boolean): Colors;
}

declare const colors: colors.Colors;

export default colors;
export const createColors: typeof colors.createColors;
export const isColorSupported: boolean;

export const reset: colors.ColorFn;
export const bold: colors.ColorFn;
export const dim: colors.ColorFn;
export const italic: colors.ColorFn;
export const underline: colors.ColorFn;
export const inverse: colors.ColorFn;
export const hidden: colors.ColorFn;
export const strikethrough: colors.ColorFn;

export const black: colors.ColorFn;
export const red: colors.ColorFn;
export const green: colors.ColorFn;
export const yellow: colors.ColorFn;
export const blue: colors.ColorFn;
export const magenta: colors.ColorFn;
export const cyan: colors.ColorFn;
export const white: colors.ColorFn;
export const gray: colors.ColorFn;

export const blackBright: colors.ColorFn;
export const redBright: colors.ColorFn;
export const greenBright: colors.ColorFn;
export const yellowBright: colors.ColorFn;
export const blueBright: colors.ColorFn;
export const magentaBright: colors.ColorFn;
export const cyanBright: colors.ColorFn;
export const whiteBright: colors.ColorFn;

export const bgBlack: colors.ColorFn;
export const bgRed: colors.ColorFn;
export const bgGreen: colors.ColorFn;
export const bgYellow: colors.ColorFn;
export const bgBlue: colors.ColorFn;
export const bgMagenta: colors.ColorFn;
export const bgCyan: colors.ColorFn;
export const bgWhite: colors.ColorFn;

export const bgBlackBright: colors.ColorFn;
export const bgRedBright: colors.ColorFn;
export const bgGreenBright: colors.ColorFn;
export const bgYellowBright: colors.ColorFn;
export const bgBlueBright: colors.ColorFn;
export const bgMagentaBright: colors.ColorFn;
export const bgCyanBright: colors.ColorFn;
export const bgWhiteBright: colors.ColorFn;

export const rgb: (r: number, g: number, b: number) => colors.ColorFn;
export const bgRgb: (r: number, g: number, b: number) => colors.ColorFn;
export const hex: (hex: string) => colors.ColorFn;
export const bgHex: (hex: string) => colors.ColorFn;
export const ansi256: (n: number) => colors.ColorFn;
export const bgAnsi256: (n: number) => colors.ColorFn;