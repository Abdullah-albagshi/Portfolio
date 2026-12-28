import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/** What happens on About while it scrolls. Run it inside a GSAP context, which also cleans it up. */
export function revealOnScroll(sheet: HTMLElement) {
	const all = (selector: string) => gsap.utils.toArray<HTMLElement>(sheet.querySelectorAll(selector));
	const once = (trigger: Element, start = 'top 88%') => ({ scroller: sheet, trigger, start, once: true });
	const along = (trigger: Element, start: string, end: string) => ({
		scroller: sheet,
		trigger,
		start,
		end,
		scrub: 0.5,
	});

	// The screenshots stay behind a little as the first screen leaves
	const hero = sheet.querySelector('.hero')!;
	gsap.to(sheet.querySelector('.wall'), {
		y: 140,
		ease: 'none',
		scrollTrigger: along(hero, 'top top', 'bottom top'),
	});

	// The intro lights up word by word
	const intro = sheet.querySelector('.intro')!;
	const { words } = SplitText.create(intro, { type: 'words', aria: 'none' });
	gsap.fromTo(
		words,
		{ opacity: 0.2 },
		{ opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: along(intro, 'top 92%', 'top 55%') },
	);

	// Headings stretch open like the big names
	all('h2').forEach((heading) => {
		gsap.fromTo(
			heading,
			{ '--w': 50, opacity: 0, y: 30 },
			{ '--w': 118, opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: once(heading, 'top 94%') },
		);
	});

	// A line draws itself, then its row rises into place
	all('.entry, .skill-groups > div').forEach((row) => {
		const logos = row.querySelectorAll('li');
		const texts = [...row.querySelectorAll('.details > *')];
		const heads = [...row.children].filter((el) => !el.matches('ul, .details'));
		const timeline = gsap
			.timeline({ scrollTrigger: once(row), defaults: { ease: 'expo.out' } })
			.fromTo(row, { '--line': 0 }, { '--line': 1, duration: 1.1, ease: 'expo.inOut' })
			.from(heads, { y: 28, opacity: 0, duration: 0.8, stagger: 0.07 }, 0.25);
		if (texts.length) timeline.from(texts, { y: 28, opacity: 0, duration: 0.8, stagger: 0.07 }, 0.4);
		if (logos.length)
			timeline.from(
				logos,
				{ y: 34, scale: 0.4, opacity: 0, duration: 0.7, stagger: 0.025, ease: 'back.out(1.8)' },
				0.3,
			);
	});

	const next = sheet.querySelector('.next')!;
	gsap.fromTo(
		next.querySelector('b'),
		{ '--w': 50 },
		{ '--w': 125, ease: 'none', scrollTrigger: along(next, 'top bottom', 'bottom bottom') },
	);

	// The lines may break elsewhere once the font is there
	document.fonts.ready.then(() => ScrollTrigger.refresh());
}
