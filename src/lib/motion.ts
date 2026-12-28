import gsap from 'gsap';
import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { projects } from '@/content/projects';
import { paths, type Route, type View } from './routes';
import { themes } from './themes';
import { currentTheme } from './use-theme';

gsap.registerPlugin(ScrollTrigger, Observer, SplitText);

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isSmall = () => innerWidth <= 760;

/** What React renders. The motion code moves between these states and commits each one at the right moment. */
export type Scene = {
	view: View;
	/** The project in focus */
	current: number;
	/** The project is opening or open; `shown` follows once its page may appear below the cover */
	open: boolean;
	shown: boolean;
	/** The header wears the colors of About and Contact */
	veiled: boolean;
};

export const sceneFor = ({ view, project }: Route): Scene => ({
	view,
	current: project ?? 0,
	open: project !== null,
	shown: project !== null,
	veiled: view !== 'work',
});

type Options = {
	route: Route;
	/** Renders a scene right away, so the next line can measure or animate it */
	commit: (scene: Scene) => void;
	navigate: (path: string) => void;
};

export type Motion = ReturnType<typeof createMotion>;

const ORDER: View[] = ['about', 'work', 'contact'];
const LAST = projects.length - 1;
/** Share of the screen the cover takes on an open project */
const HERO = 0.76;
const VISIBLE = 'inset(0% 0 0% 0)';
const ABOVE = 'inset(0% 0 100% 0)';
const BELOW = 'inset(100% 0 0% 0)';

export function createMotion(root: HTMLElement, { route, commit, navigate }: Options) {
	const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
	const one = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
	const listen = new AbortController();
	const { signal } = listen;

	const still = reducedMotion();
	const pace = still ? 0.001 : 1;

	const stage = one('.stage');
	const cover = one('.cover');
	const header = one('.header');
	const ring = one('.ring');
	const sheets = { about: one('.sheet.about'), contact: one('.sheet.contact') };
	const solid = all('.titles.solid > *');
	const line = all('.titles.line > [data-project]');
	const [aboutTitle, contactTitle] = all('.titles.line > [data-end]');
	const panes = all('.pane');
	const arts = panes.map((pane) => pane.querySelector<HTMLElement>('.art')!);
	const backs = all('.backdrop > .art');

	let scene = sceneFor(route);
	let target = route;
	let busy = false;
	const looks = () => themes[currentTheme()].looks;
	const set = (patch: Partial<Scene>) => {
		scene = { ...scene, ...patch };
		commit(scene);
	};

	// Titles: the one in focus sits in the middle, its neighbors peek in from the edges
	const slots = [
		...projects.map((_, index) => ({ index, parts: [solid[index], line[index]] })),
		{ index: -1, parts: [aboutTitle] },
		{ index: projects.length, parts: [contactTitle] },
	];
	const height = () => stage.clientHeight;
	const offset = (distance: number) => height() * (distance === -1 && isSmall() ? -0.372 : distance * 0.5);
	const heroOffset = () => height() * (HERO - 0.5);
	const focused = () => [solid[scene.current], line[scene.current]];
	const lineColor = (distance: number) => (distance ? looks()[scene.current].ink : looks()[scene.current].line);

	const paint = () => {
		const { ground, ink } = looks()[scene.current];
		gsap.set(root, { '--ground': ground, '--ink': ink });
	};

	const settle = () => {
		slots.forEach(({ index, parts }) => {
			const distance = index - scene.current;
			const outline = parts[parts.length - 1];
			gsap.set(parts, {
				yPercent: -50,
				y: scene.open && !distance ? heroOffset() : offset(distance),
				'--w': distance ? 75 : 125,
			});
			if (parts[1]) gsap.set(parts[0], { opacity: distance ? 0 : 1, visibility: 'visible' });
			gsap.set(outline, {
				opacity: distance ? 0.55 : 1,
				'--line': lineColor(distance),
				visibility: Math.abs(distance) > 1 || (scene.open && distance) ? 'hidden' : 'visible',
			});
		});
		gsap.set(panes, {
			visibility: (i: number) => (i === scene.current ? 'visible' : 'hidden'),
			clipPath: 'none',
			zIndex: 'auto',
		});
		gsap.set(backs, { opacity: (i: number) => (i === scene.current ? 0.9 : 0) });
		gsap.set('.count, .hint', { opacity: scene.open ? 0 : 1 });
	};

	// The outline of the title in focus is only drawn where the cover is
	const trim = () => {
		if (scene.view !== 'work' && !busy) return;
		const c = cover.getBoundingClientRect();
		const t = line[scene.current].getBoundingClientRect();
		const side = (value: number) => `${Math.max(-6, value)}px`;
		line.forEach((title, i) => {
			title.style.clipPath =
				i === scene.current
					? `inset(${side(c.top - t.top)} ${side(t.right - c.right)} ${side(t.bottom - c.bottom)} ${side(c.left - t.left)})`
					: '';
		});
	};

	const watch = Observer.create({
		target: stage,
		type: 'wheel,touch',
		tolerance: 24,
		preventDefault: true,
		onUp: (self) => (self.event.type === 'wheel' ? wheel(-1) : swipe(1)),
		onDown: (self) => (self.event.type === 'wheel' ? wheel(1) : swipe(-1)),
	});
	const lock = () => (scene.open || scene.view !== 'work' ? watch.disable() : watch.enable());

	const release = () => {
		busy = false;
		lock();
		follow();
	};

	// One wheel gesture or swipe moves one project, however long the trackpad keeps gliding
	let lastWheel = 0;
	let spentAt = 0;
	let swiped = false;
	const wheel = (direction: number) => {
		if (busy || (spentAt && performance.now() - spentAt < 2200)) return;
		spentAt = performance.now();
		step(direction);
	};
	const swipe = (direction: number) => {
		if (busy || swiped) return;
		swiped = true;
		step(direction);
	};
	stage.addEventListener(
		'wheel',
		() => {
			const now = performance.now();
			if (now - lastWheel > 180) spentAt = 0;
			lastWheel = now;
		},
		{ passive: true, capture: true, signal },
	);
	stage.addEventListener('touchstart', () => void (swiped = false), { passive: true, capture: true, signal });

	// Scrolling back up from the projects lands where About was left; every other way in starts at the top
	let keepScroll = false;
	const step = (direction: number) => {
		if (busy || scene.open || scene.view !== 'work') return;
		const from = scene.current;
		const to = from + direction;
		if (to < 0) {
			keepScroll = true;
			return navigate(paths.about);
		}
		if (to > LAST) return navigate(paths.contact);
		busy = true;
		lean(false);
		set({ current: to });

		const move = gsap.timeline({
			defaults: { duration: pace, ease: 'expo.inOut' },
			onComplete() {
				settle();
				release();
			},
		});
		slots.forEach(({ index, parts }) => {
			const distance = index - to;
			const outline = parts[parts.length - 1];
			outline.style.visibility = 'visible';
			move
				.fromTo(parts, { y: offset(distance + direction) }, { y: offset(distance), '--w': distance ? 75 : 125 }, 0)
				.to(outline, { opacity: distance ? 0.55 : 1, '--line': lineColor(distance) }, 0);
			if (parts[1])
				move.to(parts[0], { opacity: distance ? 0 : 1, duration: 0.4 * pace, ease: 'none' }, distance ? 0 : 0.1 * pace);
		});
		const { ground, ink } = looks()[to];
		gsap.set(panes[to], { visibility: 'visible', zIndex: 2 });
		gsap.set(panes[from], { zIndex: 1 });
		move
			.to(root, { '--ground': ground, '--ink': ink, duration: 0.7 * pace, ease: 'power2.inOut' }, 0.15 * pace)
			.fromTo(panes[to], { clipPath: direction > 0 ? BELOW : ABOVE }, { clipPath: VISIBLE }, 0)
			.fromTo(arts[to], { yPercent: direction * 45, scale: 1.25 }, { yPercent: 0, scale: 1 }, 0)
			.fromTo(arts[from], { yPercent: 0 }, { yPercent: -direction * 30, clearProps: 'transform' }, 0)
			.to(backs[from], { opacity: 0 }, 0)
			.to(backs[to], { opacity: 0.9 }, 0.1 * pace);
	};

	// Covers lean with the pointer, and hovering brings the project forward
	const lean = (on: boolean) => {
		if (on && (busy || scene.open)) return;
		gsap.to(cover, { scale: on ? 1.06 : 1, duration: 0.8 * pace, ease: 'power3.out' });
		gsap.to(focused(), { '--w': on ? 150 : 125, duration: 0.8 * pace, ease: 'power3.out' });
		if (!still) gsap.to(ring, { opacity: on ? 1 : 0, scale: on ? 1 : 0.2, duration: 0.35 * pace });
	};
	if (matchMedia('(hover: hover)').matches) {
		cover.addEventListener('pointerenter', () => lean(true), { signal });
		cover.addEventListener('pointerleave', () => lean(false), { signal });
	}
	if (!still) {
		const ringX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' });
		const ringY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' });
		const layers = all('.pane [data-depth]').map((layer) => ({
			depth: Number(layer.dataset.depth) * 60,
			x: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3' }),
			y: gsap.quickTo(layer, 'y', { duration: 0.9, ease: 'power3' }),
		}));
		addEventListener(
			'pointermove',
			(event) => {
				if (event.pointerType === 'touch' || scene.view !== 'work') return;
				ringX(event.clientX);
				ringY(event.clientY);
				layers.forEach(({ depth, x, y }) => {
					x((0.5 - event.clientX / innerWidth) * depth);
					y((0.5 - event.clientY / innerHeight) * depth);
				});
			},
			{ signal },
		);
	}

	// The page of an open project
	let page: gsap.Context | undefined;
	const reveal = () => {
		ScrollTrigger.refresh();
		if (still) return;
		page = gsap.context(() => {
			SplitText.create('.summary', {
				type: 'lines',
				mask: 'lines',
				onSplit: (split) => gsap.from(split.lines, { yPercent: 105, duration: 0.9, stagger: 0.08, ease: 'expo.out' }),
			});
			gsap.from('.facts li, .facts .text-link', {
				y: 24,
				opacity: 0,
				duration: 0.7,
				stagger: 0.05,
				delay: 0.15,
				ease: 'power3.out',
			});
			// Every other column moves faster. A column moves as one, so its screens never overlap.
			const drift = (el: HTMLElement) => {
				const gallery = el.parentElement!;
				if (gallery.dataset.kind !== 'phones') return 0;
				const first = gallery.firstElementChild as HTMLElement;
				return Math.round((el.offsetLeft - first.offsetLeft) / el.offsetWidth) % 2;
			};
			gsap.fromTo(
				'.gallery > *',
				{ y: (_: number, el: HTMLElement) => 60 + drift(el) * 60 },
				{
					y: (_: number, el: HTMLElement) => -drift(el) * 36,
					ease: 'none',
					scrollTrigger: { trigger: '.gallery', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
				},
			);
			gsap.utils.toArray<HTMLElement>('.posters img').forEach((poster, i) => {
				gsap.from(poster, {
					clipPath: 'inset(100% 0 0 0)',
					scale: 1.12,
					duration: 1.1,
					delay: (i % 2) * 0.12,
					ease: 'expo.out',
					scrollTrigger: { trigger: poster, start: 'top 90%', once: true },
				});
			});
			gsap.fromTo(
				arts[scene.current],
				{ yPercent: 0 },
				{
					yPercent: 18,
					ease: 'none',
					scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom top', scrub: true },
				},
			);
			gsap.fromTo(
				'.project .next b',
				{ x: '12vw' },
				{
					x: 0,
					ease: 'none',
					scrollTrigger: { trigger: '.project .next', start: 'top bottom', end: 'bottom bottom', scrub: 0.4 },
				},
			);
		}, root);
	};
	const conceal = () => {
		page?.revert();
		page = undefined;
		gsap.set(arts, { clearProps: 'transform' });
	};
	const focusPage = () => one('.project h1')?.focus({ preventScroll: true });

	/** Changes project without any movement, for when nobody is looking */
	const jump = (current: number, open: boolean) => {
		conceal();
		scrollTo(0, 0);
		set({ current, open, shown: open });
		gsap.set(cover, { clearProps: 'all' });
		paint();
		settle();
		if (open) reveal();
	};

	// The cover grows to fill the screen and the title settles on its lower edge, half outline and half solid
	const openProject = () => {
		lean(false);
		busy = true;
		set({ open: true });
		lock();
		slots.forEach(({ index, parts }) => {
			if (index !== scene.current) gsap.set(parts, { visibility: 'hidden' });
		});
		gsap
			.timeline({
				defaults: { duration: 1.1 * pace, ease: 'expo.inOut' },
				onComplete() {
					set({ shown: true });
					gsap.set(cover, { clearProps: 'all' });
					reveal();
					focusPage();
					release();
				},
			})
			.to(cover, { left: '0%', top: '0%', width: '100%', height: `${HERO * 100}%`, scale: 1 }, 0)
			.to(focused(), { y: heroOffset }, 0)
			.to('.count, .hint', { opacity: 0, duration: 0.3 * pace }, 0);
	};

	const closeProject = () => {
		busy = true;
		conceal();
		scrollTo(0, 0);
		set({ open: false, shown: false });
		const home = isSmall()
			? { left: '26%', top: '17%', width: '74%', height: '58%' }
			: { left: '44%', top: '22%', width: '40%', height: '54%' };
		gsap
			.timeline({
				defaults: { duration: pace, ease: 'expo.inOut' },
				onComplete() {
					gsap.set(cover, { clearProps: 'all' });
					settle();
					panes[scene.current].querySelector('a')?.focus({ preventScroll: true });
					release();
				},
			})
			.fromTo(cover, { left: '0%', top: '0%', width: '100%', height: `${HERO * 100}%` }, home, 0)
			.to(focused(), { y: 0 }, 0)
			.to('.count, .hint', { opacity: 1, duration: 0.4 * pace }, 0.6 * pace);
	};

	// Straight on to the next project: its color already waits at the foot of the page and rises to become the new ground
	const openNext = () => {
		busy = true;
		const next = scene.current + 1;
		const veil = document.createElement('div');
		veil.className = 'veil';
		veil.style.background = looks()[next].ground;
		root.append(veil);
		gsap.fromTo(
			veil,
			{ clipPath: `inset(${Math.max(0, one('.project .next').getBoundingClientRect().top)}px 0 0 0)` },
			{
				clipPath: 'inset(0px 0 0 0)',
				duration: 0.7 * pace,
				ease: 'expo.inOut',
				onComplete() {
					jump(next, true);
					veil.remove();
					focusPage();
					gsap.fromTo(focused(), { '--w': 50 }, { '--w': 125, duration: 1.1 * pace, ease: 'expo.out' });
					gsap.fromTo(
						cover,
						{ clipPath: BELOW },
						{ clipPath: VISIBLE, duration: pace, ease: 'expo.out', clearProps: 'clipPath', onComplete: release },
					);
				},
			},
		);
	};

	// About, the projects and Contact lie in that order down the page. A sheet slides over the one before it
	const cross = (to: View) => {
		const from = scene.view;
		const down = ORDER.indexOf(to) > ORDER.indexOf(from);
		const colors = themes[currentTheme()];
		const inkOf = (view: View) => (view === 'work' ? looks()[scene.current].ink : colors.ink);
		const comingIn = to === 'work' ? null : sheets[to];
		const goingOut = from === 'work' ? null : sheets[from];
		busy = true;
		lean(false);
		gsap.set(header, { '--header-ink': inkOf(from) });
		gsap.set([comingIn, goingOut].filter(Boolean), {
			visibility: 'visible',
			zIndex: (_: number, el: HTMLElement) => (el === comingIn ? 6 : 5),
		});
		if (comingIn && !keepScroll) comingIn.scrollTop = 0;
		keepScroll = false;
		set({ view: to });
		lock();

		const move = gsap.timeline({
			defaults: { duration: pace, ease: 'expo.inOut' },
			onComplete() {
				gsap.set(header, { clearProps: '--header-ink' });
				gsap.set(Object.values(sheets), { clearProps: 'visibility,zIndex,clipPath' });
				comingIn?.focus({ preventScroll: true });
				release();
			},
		});
		const flip = (to === 'work' ? 0.66 : 0.4) * pace;
		move
			.call(() => set({ veiled: to !== 'work' }), undefined, down && to !== 'work' ? 0.85 * pace : flip)
			.to(header, { '--header-ink': inkOf(to), duration: 0.15 * pace }, flip);
		if (goingOut) move.fromTo(goingOut, { clipPath: VISIBLE }, { clipPath: down ? ABOVE : BELOW }, 0);
		if (comingIn) move.fromTo(comingIn, { clipPath: down ? BELOW : ABOVE }, { clipPath: VISIBLE }, 0);
		else if (!scene.open) {
			move
				.fromTo(
					arts[scene.current],
					{ scale: 1.35 },
					{ scale: 1, duration: 1.3 * pace, ease: 'expo.out', clearProps: 'transform' },
					0.3 * pace,
				)
				.fromTo(focused(), { '--w': 50 }, { '--w': 125, duration: 1.1 * pace, ease: 'expo.out' }, 0.4 * pace);
		}
	};

	/** Moves one scene closer to the address in the browser. Runs again after each movement until both agree */
	const follow = () => {
		if (busy) return;
		const { view, project } = target;
		const shown = scene.open ? scene.current : null;
		if (view !== 'work') {
			if (view !== scene.view) cross(view);
		} else if (scene.view !== 'work') {
			if (project !== shown) jump(project ?? scene.current, project !== null);
			cross('work');
		} else if (project === null) {
			if (scene.open) closeProject();
		} else if (!scene.open) {
			if (project !== scene.current) jump(project, false);
			openProject();
		} else if (project === scene.current + 1) openNext();
		else if (project !== scene.current) jump(project, true);
	};

	// A fresh scroll, swipe or key past the edge of About or Contact moves on to the projects
	const edges: [HTMLElement, 1 | -1][] = [
		[sheets.about, 1],
		[sheets.contact, -1],
	];
	edges.forEach(([sheet, direction]) => {
		const atEdge = () =>
			direction > 0 ? sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 3 : sheet.scrollTop <= 2;
		let previous = 0;
		let ready = false;
		let startY = 0;
		const leave = () => navigate(paths.work);
		sheet.addEventListener(
			'wheel',
			(event) => {
				const now = performance.now();
				if (now - previous > 180) ready = atEdge();
				previous = now;
				if (!busy && ready && atEdge() && event.deltaY * direction > 0) {
					ready = false;
					spentAt = lastWheel = now;
					leave();
				}
			},
			{ passive: true, signal },
		);
		sheet.addEventListener(
			'touchstart',
			(event) => {
				ready = atEdge();
				startY = event.touches[0].clientY;
			},
			{ passive: true, signal },
		);
		sheet.addEventListener(
			'touchend',
			(event) => {
				if (!busy && ready && atEdge() && (startY - event.changedTouches[0].clientY) * direction > 50) leave();
			},
			{ passive: true, signal },
		);
		sheet.addEventListener(
			'keydown',
			(event) => {
				if (event.defaultPrevented || busy || !atEdge()) return;
				if (!(direction > 0 ? ['ArrowDown', 'PageDown'] : ['ArrowUp', 'PageUp']).includes(event.key)) return;
				event.preventDefault();
				event.stopPropagation();
				leave();
			},
			{ signal },
		);
	});

	addEventListener(
		'keydown',
		(event) => {
			if (event.defaultPrevented || scene.view !== 'work') return;
			if (scene.open) {
				if (event.key === 'Escape') navigate(paths.work);
				return;
			}
			const direction = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key)
				? 1
				: ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)
					? -1
					: 0;
			if (!direction) return;
			event.preventDefault();
			step(direction);
		},
		{ signal },
	);
	addEventListener('resize', () => void (busy || settle()), { signal });

	paint();
	settle();
	lock();
	gsap.ticker.add(trim);
	root.dataset.ready = '';
	if (scene.open) document.fonts.ready.then(() => signal.aborted || reveal());

	return {
		go(next: Route) {
			target = next;
			follow();
		},
		step,
		/** Takes the new theme's colors, after any running movement */
		recolor() {
			if (busy) return void gsap.delayedCall(0.06, () => signal.aborted || this.recolor());
			paint();
			settle();
		},
		destroy() {
			listen.abort();
			gsap.ticker.remove(trim);
			watch.kill();
			conceal();
			gsap.killTweensOf([
				root,
				cover,
				header,
				ring,
				...solid,
				...line,
				...panes,
				...arts,
				...backs,
				...Object.values(sheets),
			]);
		},
	};
}
