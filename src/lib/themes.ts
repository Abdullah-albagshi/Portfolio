/** The colors of one project: ground, text on it, cover, title outline over the cover, shapes in the blurred backdrop. */
export type Look = { ground: string; ink: string; cover: string; line: string; shape: string };
/** Background and text of the colored blocks on About and Contact */
type Accent = [ground: string, ink: string];
type Accents = { whatsapp: Accent; cv: Accent; front: Accent; back: Accent; tools: Accent };
type Theme = { label: string; ground: string; ink: string; accents: Accents; looks: Look[] };

const look = (ground: string, ink: string, cover: string, line: string, shape: string): Look => ({
	ground,
	ink,
	cover,
	line,
	shape,
});

const mixed: Theme = {
	label: 'Mixed',
	ground: '#0f5c56',
	ink: '#fbe9d0',
	accents: {
		whatsapp: ['#2fd17a', '#052e1c'],
		cv: ['#ff9ccb', '#3a0520'],
		front: ['#fbe9d0', '#0f5c56'],
		back: ['#17756a', '#fff6e8'],
		tools: ['#0a423e', '#fbe9d0'],
	},
	looks: [
		look('#0a7d4c', '#ffffff', '#b9f2cd', '#06341f', '#12965d'),
		look('#e35bff', '#26002e', '#14062b', '#f6dcff', '#cf3df0'),
		look('#ff7a2f', '#240a02', '#ffe6cc', '#240a02', '#ff9150'),
		look('#2036f5', '#ffffff', '#0c0a3e', '#dfe4ff', '#4a60ff'),
		look('#c4f04d', '#07362e', '#ff9ccb', '#07362e', '#a5e02c'),
		look('#ff9ccb', '#3a0520', '#8a1248', '#ffd9ea', '#ff74b5'),
	],
};

const luminance = (hex: string) =>
	[0.3, 0.59, 0.11].reduce((sum, k, i) => sum + k * parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16), 0);

// One palette for the whole site. Projects step through its tints, and each cover takes the
// tint that keeps the outlined title readable over that cover's screens.
const palette = (label: string, ground: string, ink: string, strong: string, soft: string): Theme => {
	const dark = luminance(ground) < luminance(ink);
	return {
		label,
		ground,
		ink,
		accents: {
			whatsapp: [strong, ink],
			cv: [soft, ink],
			front: [ink, ground],
			back: [strong, ink],
			tools: [soft, ink],
		},
		looks: [strong, soft, ground, strong, soft, strong].map((g, i) => {
			const lightScreens = i % 2 === 0;
			const shape = `color-mix(in srgb, ${g} 90%, ${ink})`;
			if (lightScreens)
				return dark ? look(g, ink, ink, ground, shape) : look(g, ink, g === soft ? strong : soft, ink, shape);
			return dark ? look(g, ink, g === soft ? ground : soft, ink, shape) : look(g, ink, ink, soft, shape);
		}),
	};
};

export const themes = {
	mixed,
	rose: palette('Rose', '#ffa3cc', '#3d0616', '#ff3a1c', '#ffe1ee'),
	cobalt: palette('Cobalt', '#dfe4ff', '#1420b8', '#93a5ff', '#f7f8ff'),
	tangerine: palette('Tangerine', '#ff7a2f', '#240a02', '#ffc24a', '#ffe6cc'),
	lime: palette('Lime', '#c9f24b', '#12331f', '#7fd957', '#eefbd0'),
	lilac: palette('Lilac', '#c8b6ff', '#2a0f5c', '#ff8fa3', '#efe8ff'),
	teal: palette('Teal', '#0f5c56', '#fbe9d0', '#146e60', '#0a423e'),
	paper: palette('Paper', '#f2f2f2', '#0d0d0d', '#bdbdbd', '#ffffff'),
	noir: palette('Noir', '#161616', '#f4f1ea', '#4a4a4a', '#262626'),
};

export type ThemeName = keyof typeof themes;
export const themeNames = Object.keys(themes) as ThemeName[];
export const isTheme = (name: unknown): name is ThemeName => typeof name === 'string' && name in themes;

const variables = ({ ground, ink, accents, looks }: Theme) =>
	[
		`--sheet:${ground}`,
		`--sheet-ink:${ink}`,
		...Object.entries(accents).flatMap(([name, [ground, ink]]) => [`--${name}:${ground}`, `--${name}-ink:${ink}`]),
		...looks.flatMap((l, i) => [
			`--ground-${i}:${l.ground}`,
			`--ink-${i}:${l.ink}`,
			`--cover-${i}:${l.cover}`,
			`--line-${i}:${l.line}`,
			`--shape-${i}:${l.shape}`,
		]),
	].join(';');

/** Every theme as CSS variables, so a saved choice is already on screen at the first paint. */
export const themeCss = themeNames
	.map((name) => `${name === 'mixed' ? ':root' : `[data-theme=${name}]`}{${variables(themes[name])}}`)
	.join('');

export const THEME_KEY = 'theme';
export const themeScript = `try{const t=localStorage.getItem('${THEME_KEY}');if(${JSON.stringify(themeNames)}.includes(t))document.documentElement.dataset.theme=t}catch{}`;
