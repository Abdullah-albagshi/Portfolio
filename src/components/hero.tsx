import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type PointerEvent } from 'react';
import { fullName, profile, skills } from '@/content/profile';
import chat from '@/images/chat.webp';
import eduDashboard from '@/images/edu-dashboard.webp';
import eduHome from '@/images/edu-home.webp';
import eduServices from '@/images/edu-services.webp';
import epLibrary from '@/images/ep-library.webp';
import epMovie from '@/images/ep-movie.webp';
import epShow from '@/images/ep-show.webp';
import epUpcoming from '@/images/ep-upcoming.webp';
import groceries from '@/images/groceries.webp';
import home from '@/images/home.webp';
import purchases from '@/images/purchases.webp';
import shopHome from '@/images/shop-home.webp';
import shopItem from '@/images/shop-item.webp';
import shopList from '@/images/shop-list.webp';
import stcBilling from '@/images/stc-billing.webp';
import stcHome from '@/images/stc-home.webp';
import stcStore from '@/images/stc-store.webp';
import { endIntro, introWaiting, playIntro } from '@/lib/intro';
import { reducedMotion } from '@/lib/motion';
import { ContactButtons } from './contact-buttons';
import { Browser, Phone } from './screens';
import { SkillList } from './skill-list';

gsap.registerPlugin(useGSAP);

const websites = [eduHome, stcHome, shopList, eduServices, stcStore, shopItem, eduDashboard, stcBilling, shopHome];
const phones = [home, epLibrary, groceries, epShow, purchases, epUpcoming, chat, epMovie];

const pick = (images: typeof websites, start: number, step: number, count: number) =>
	Array.from({ length: count }, (_, i) => images[(start + i * step) % images.length]);

/** Columns of project screenshots, websites and phones in turn */
const wall = [
	{ Screen: Browser, images: pick(websites, 0, 2, 6) },
	{ Screen: Phone, images: pick(phones, 0, 3, 5) },
	{ Screen: Browser, images: pick(websites, 4, 2, 6) },
	{ Screen: Phone, images: pick(phones, 1, 3, 5) },
	{ Screen: Browser, images: pick(websites, 7, 2, 6) },
	{ Screen: Phone, images: pick(phones, 2, 3, 5) },
];

/** After this long without a pointer the light moves on its own again */
const IDLE = 2.5;

/** A wall of project screenshots behind the main color. A light follows the pointer and shows them clearly. */
export function Hero({ active }: { active: boolean }) {
	const box = useRef<HTMLDivElement>(null);
	const pointer = useRef({ x: 0, y: 0, time: -IDLE });

	useGSAP(
		() => {
			if (!active) return endIntro();
			const el = box.current!;
			const columns = gsap.utils.toArray<HTMLElement>('.wall > *', el);
			const still = reducedMotion();
			const light = { x: 0.62, y: 0.36, size: still ? 1 : 0 };
			const draw = () => {
				el.style.setProperty('--x', `${light.x * 100}%`);
				el.style.setProperty('--y', `${light.y * 100}%`);
				el.style.setProperty('--size', String(light.size));
			};
			draw();
			if (still) return;
			let lit = !introWaiting();
			const stopIntro = lit ? undefined : playIntro(el, () => void (lit = true));
			const move = (time: number) => {
				if (el.closest('.sheet')!.scrollTop > el.offsetHeight) return;
				const { x, y, time: last } = pointer.current;
				const idle = time - last > IDLE;
				light.x += ((idle ? 0.5 + 0.36 * Math.sin(time * 0.55) : x) - light.x) * 0.08;
				light.y += ((idle ? 0.38 + 0.2 * Math.sin(time * 0.83) : y) - light.y) * 0.08;
				if (lit) light.size += (1 - light.size) * 0.04;
				draw();
				columns.forEach((column, i) => {
					column.style.transform = `translateY(${(i % 2 ? -1 : 1) * Math.sin(time * 0.12) * 60 - 60}px)`;
				});
			};
			gsap.ticker.add(move);
			return () => {
				gsap.ticker.remove(move);
				stopIntro?.();
			};
		},
		{ dependencies: [active] },
	);

	const follow = (event: PointerEvent) => {
		const { left, top, width, height } = box.current!.getBoundingClientRect();
		pointer.current = {
			x: (event.clientX - left) / width,
			y: (event.clientY - top) / height,
			time: gsap.ticker.time,
		};
	};

	return (
		<div className='hero' ref={box} onPointerMove={follow} onPointerDown={follow}>
			<div className='wall' aria-hidden='true'>
				{wall.map(({ Screen, images }, i) => (
					<div key={i}>
						{images.map((image, k) => (
							<Screen
								key={k}
								image={image}
								sizes={i % 2 ? '(max-width: 760px) 30vw, 13vw' : '(max-width: 760px) 60vw, 26vw'}
							/>
						))}
					</div>
				))}
			</div>
			<div className='shade' />
			<h1 className='sr-only'>
				{fullName}, {profile.role}
			</h1>
			<p className='full-name' aria-hidden='true'>
				{profile.first}
				<br />
				{profile.last}
			</p>
			<div className='foot'>
				<div>
					<p className='role' aria-hidden='true'>
						{profile.role}
					</p>
					<SkillList skills={[...skills.front.main, ...skills.back.main]} />
				</div>
				<ContactButtons />
			</div>
		</div>
	);
}
