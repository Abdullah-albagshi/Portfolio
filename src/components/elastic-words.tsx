import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { isSmall, reducedMotion } from '@/lib/motion';

gsap.registerPlugin(useGSAP);

const restWidth = () => (isSmall() ? 62 : 100);

/** Huge words whose letters widen near the pointer while the others give way. Without a pointer a slow wave does it. */
export function ElasticWords({ words, active }: { words: string[]; active: boolean }) {
	const box = useRef<HTMLHeadingElement>(null);

	useGSAP(
		() => {
			const heading = box.current!;
			const rows = [...heading.children].map((row) => ({
				row: row as HTMLElement,
				letters: [...row.children] as HTMLElement[],
			}));
			const letters = rows.flatMap((r) => r.letters);
			const longest = Math.max(...rows.map((r) => r.letters.length));
			let full = 0;

			const fit = () => {
				gsap.set(letters, { '--w': restWidth() });
				rows.forEach(({ row }) => (row.style.transform = ''));
				heading.style.fontSize = '100px';
				const width = Math.max(...rows.map(({ row }) => row.offsetWidth));
				heading.style.fontSize = `${Math.min((100 * heading.clientWidth) / width, innerHeight * (isSmall() ? 0.125 : 0.17))}px`;
				full = Math.max(...rows.map(({ row }) => row.offsetWidth));
			};
			const listen = new AbortController();
			const { signal } = listen;
			fit();
			document.fonts.ready.then(() => signal.aborted || fit());
			addEventListener('resize', fit, { signal });
			if (!active || reducedMotion()) return () => listen.abort();

			let strength = 0;
			let opened = false;
			const pull = { x: 0.5, pointer: 0 };
			gsap.fromTo(
				letters,
				{ '--w': 50 },
				{
					'--w': restWidth(),
					duration: 0.9,
					delay: 0.35,
					stagger: 0.02,
					ease: 'expo.out',
					onComplete: () => void (opened = true),
				},
			);
			addEventListener(
				'pointermove',
				(event) => {
					if (event.pointerType !== 'touch')
						gsap.to(pull, {
							x: event.clientX / innerWidth,
							pointer: 1,
							duration: 0.6,
							ease: 'power3.out',
							overwrite: true,
						});
				},
				{ signal },
			);

			const flex = (time: number) => {
				if (!opened) return;
				strength += (1 - strength) * 0.04;
				const rest = restWidth();
				rows.forEach(({ row, letters }, r) => {
					const wave = 0.5 + 0.5 * Math.sin(time * 0.8 + r * 2.4);
					const at = pull.pointer * pull.x + (1 - pull.pointer) * wave;
					const shares = letters.map(
						(_, i) => 1 - 0.45 * strength + 1.1 * strength * Math.exp(-(((i + 0.5) / longest - at) ** 2) / 0.03),
					);
					// Share out the row's width, then correct for letters that hit the limits of the typeface
					let scale = (rest * letters.length) / shares.reduce((a, b) => a + b);
					let widths = shares;
					for (let n = 0; n < 4; n++) {
						widths = shares.map((share) => gsap.utils.clamp(50, 150, scale * share));
						scale *= (rest * letters.length) / widths.reduce((a, b) => a + b);
					}
					letters.forEach((letter, i) => letter.style.setProperty('--w', widths[i].toFixed(1)));
					row.style.transform = `scaleX(${1 + (full / row.offsetWidth - 1) * strength})`;
				});
			};
			gsap.ticker.add(flex);
			return () => {
				listen.abort();
				gsap.ticker.remove(flex);
			};
		},
		{ dependencies: [active] },
	);

	return (
		<h1 className='elastic' ref={box} aria-label={words.join(' ')}>
			{words.map((word) => (
				<span key={word} aria-hidden='true'>
					{[...word].map((letter, i) => (
						<i key={i}>{letter}</i>
					))}
				</span>
			))}
		</h1>
	);
}
