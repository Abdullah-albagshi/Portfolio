import { useEffect, useRef, useState } from 'react';
import { themeNames, themes, type ThemeName } from '@/lib/themes';
import { setTheme, useTheme } from '@/lib/use-theme';

const swatch = (name: ThemeName) => {
	const { ground, ink, looks } = themes[name];
	return name === 'mixed'
		? `conic-gradient(${ground} 25%, ${looks[1].ground} 0 50%, ${looks[2].ground} 0 75%, ${looks[0].ground} 0)`
		: `linear-gradient(90deg, ${ground} 50%, ${ink} 50%)`;
};

export function ThemePicker() {
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const box = useRef<HTMLDivElement>(null);
	const button = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		const listen = new AbortController();
		const { signal } = listen;
		document.addEventListener('pointerdown', (event) => box.current?.contains(event.target as Node) || setOpen(false), {
			signal,
		});
		document.addEventListener(
			'keydown',
			(event) => {
				if (event.key !== 'Escape') return;
				event.preventDefault();
				setOpen(false);
				button.current?.focus();
			},
			{ signal, capture: true },
		);
		return () => listen.abort();
	}, [open]);

	return (
		<div className='picker' ref={box}>
			<button
				ref={button}
				type='button'
				className='swatch'
				aria-label='Change colors'
				title='Change colors'
				aria-expanded={open}
				aria-controls='themes'
				onClick={() => setOpen(!open)}
			>
				<i style={{ background: swatch(theme) }} />
			</button>
			<div id='themes' className='themes' role='group' aria-label='Colors' hidden={!open}>
				{themeNames.map((name) => (
					<button
						key={name}
						type='button'
						className='swatch'
						aria-label={themes[name].label}
						title={themes[name].label}
						aria-pressed={name === theme}
						onClick={() => setTheme(name)}
					>
						<i style={{ background: swatch(name) }} />
					</button>
				))}
			</div>
		</div>
	);
}
