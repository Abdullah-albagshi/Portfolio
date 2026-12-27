import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

/** Seconds from the first letter to the finished first screen */
const DURATION = 2.5;

export const introWaiting = () => 'intro' in document.documentElement.dataset;
export const endIntro = () => {
	delete document.documentElement.dataset.intro;
};

/** Two initials open into the full name, which then becomes the first screen. Returns the cleanup. */
export function playIntro(hero: HTMLElement, onReveal: () => void) {
	const name = hero.querySelector<HTMLElement>('.full-name')!;
	const wall = hero.querySelectorAll('.wall');
	const rest = [hero.closest('.site')!.querySelector('.header'), hero.querySelector('.foot')];
	const skipOn = ['pointerdown', 'wheel', 'keydown'] as const;
	let split: SplitText | undefined;
	let timeline: gsap.core.Timeline | undefined;
	let stopped = false;

	const clear = () => {
		stopped = true;
		skipOn.forEach((type) => removeEventListener(type, skip));
		timeline?.kill();
		split?.revert();
		gsap.set([name, ...wall, ...rest], { clearProps: 'all' });
	};
	const finish = () => {
		clear();
		endIntro();
	};
	const skip = () => {
		onReveal();
		finish();
	};

	const start = () => {
		if (stopped) return;
		const style = getComputedStyle(hero);
		const ground = style.getPropertyValue('--sheet').trim();
		const ink = style.getPropertyValue('--sheet-ink').trim();
		split = SplitText.create(name, { type: 'lines,chars', aria: 'none' });
		const words = split.lines.map((line) => [...line.querySelectorAll<HTMLElement>(':scope > *')]);
		const initials = words.map(([first]) => first);
		const others = words.flatMap((letters) => letters.slice(1));
		const order = words.flatMap((letters) => letters.slice(1).map((_, i) => i * 0.05));
		const widths = others.map((letter) => letter.getBoundingClientRect().width);

		gsap.set(name, { opacity: 1, color: ink, '--outline': 0, transformOrigin: '0 0' });
		gsap.set(others, { width: 0, opacity: 0 });

		// The name stays in the middle while it opens, then settles into its place
		const place = { settled: 0 };
		const follow = () => {
			gsap.set(name, { x: 0, y: 0, scale: 1 });
			const { left, top, width, height } = name.getBoundingClientRect();
			const away = 1 - place.settled;
			const scale = 1 + away * 0.35;
			gsap.set(name, {
				scale,
				x: (hero.clientWidth / 2 - left - (width * scale) / 2) * away,
				y: (hero.clientHeight / 2 - top - (height * scale) / 2) * away,
			});
		};
		follow();

		timeline = gsap
			.timeline({ onUpdate: follow, onComplete: finish })
			.from(initials, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, stagger: 0.12, ease: 'expo.out' })
			.addLabel('open', '+=0.25')
			.to(others, { width: (i) => widths[i], duration: 1, stagger: (i) => order[i], ease: 'expo.inOut' }, 'open')
			.to(others, { opacity: 1, duration: 0.4, stagger: (i) => order[i] }, 'open+=0.35')
			.to(place, { settled: 1, duration: 1, ease: 'expo.inOut' }, 'open-=0.05')
			.addLabel('reveal', '-=0.2')
			.to(name, { color: ground, '--outline': 1, duration: 0.6 }, 'reveal')
			.to(wall, { opacity: 1, duration: 0.9, ease: 'power1.inOut' }, 'reveal')
			.call(onReveal, undefined, 'reveal+=0.2')
			.fromTo(
				rest,
				{ autoAlpha: 0, y: (i) => (i ? 30 : -20) },
				{ autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out' },
				'reveal+=0.35',
			);
		timeline.timeScale(timeline.duration() / DURATION);
	};

	skipOn.forEach((type) => addEventListener(type, skip, { passive: true }));
	// The letters need their own font to have the right widths
	const patience = new Promise((resolve) => setTimeout(resolve, 1500));
	Promise.race([document.fonts.ready, patience]).then(start);
	return clear;
}
