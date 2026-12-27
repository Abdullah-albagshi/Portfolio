import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { fullName, profile, skills } from '@/content/profile';
import { getUserById, searchAndStore } from '@/content/snippets';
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
import { reducedMotion } from '@/lib/motion';
import { ContactButtons } from './contact-buttons';
import { Browser, Code, Phone } from './screens';
import { SkillList } from './skill-list';

gsap.registerPlugin(useGSAP);

const Title = () => (
	<>
		<p className='full-name'>
			{profile.first} <span>{profile.last}</span>
		</p>
		<p className='role'>{profile.role}</p>
		<p className='work-now'>{profile.work}</p>
	</>
);

/** Columns of project screenshots: websites, phones, websites */
const wall = [
	{ Screen: Browser, images: [eduHome, stcHome, shopList, eduDashboard] },
	{ Screen: Phone, images: [home, epLibrary, groceries, epShow, purchases, epUpcoming, chat, epMovie] },
	{ Screen: Browser, images: [stcStore, shopItem, eduServices, stcBilling, shopHome] },
];

/** Phones and upright tablets, the same condition as in globals.css */
const STACKED = '(max-width: 760px), (max-width: 1100px) and (orientation: portrait)';

/** Front end on one side, back end on the other. The edge between them follows the pointer. */
export function TwoSides({ active }: { active: boolean }) {
	const box = useRef<HTMLDivElement>(null);
	const edge = useRef<HTMLDivElement>(null);
	const split = useRef({ at: 100, touched: false, held: false });

	const draw = () => {
		const { at } = split.current;
		box.current!.style.setProperty('--split', `${at}%`);
		edge.current!.setAttribute('aria-valuenow', String(Math.round(at)));
		// A list leaves before the edge would cut through it
		const room = matchMedia(STACKED).matches ? 47 : 23;
		box.current!.toggleAttribute('data-no-front', at < room);
		box.current!.toggleAttribute('data-no-back', at > 100 - room);
	};
	const moveTo = (at: number, duration: number) => {
		split.current.touched = true;
		gsap.to(split.current, {
			at: gsap.utils.clamp(4, 96, at),
			duration: reducedMotion() ? 0 : duration,
			ease: 'power3.out',
			overwrite: true,
			onUpdate: draw,
			onComplete: draw,
		});
	};

	useGSAP(
		() => {
			if (!active) return;
			const state = split.current;
			state.touched = false;
			if (reducedMotion()) {
				state.at = 50;
				return draw();
			}
			if (box.current!.closest('.sheet')!.scrollTop < 5)
				gsap.fromTo(
					state,
					{ at: 100 },
					{ at: 50, duration: 1.6, delay: 0.2, ease: 'expo.inOut', overwrite: true, onUpdate: draw },
				);
			gsap.utils.toArray<HTMLElement>('.wall > *', box.current).forEach((column, i) => {
				const [from, to] = i % 2 ? [-50, 0] : [0, -50];
				gsap.fromTo(column, { yPercent: from }, { yPercent: to, duration: 45 + i * 8, ease: 'none', repeat: -1 });
			});
			// Until someone takes hold of it, the edge sways a little
			let ease = 0;
			const sway = (time: number) => {
				if (state.touched || gsap.isTweening(state)) return void (ease = 0);
				ease = Math.min(1, ease + 0.01);
				state.at = 50 + Math.sin(time * 0.7) * 9 * ease;
				draw();
			};
			gsap.ticker.add(sway);
			return () => gsap.ticker.remove(sway);
		},
		{ dependencies: [active] },
	);

	const follow = (event: PointerEvent) => {
		const mouse = event.pointerType === 'mouse';
		if (mouse || split.current.held) moveTo((event.clientX / innerWidth) * 100, mouse ? 0.7 : 0.15);
	};
	const press = (event: KeyboardEvent) => {
		const by = { ArrowLeft: -8, ArrowRight: 8 }[event.key];
		if (!by) return;
		event.preventDefault();
		moveTo(split.current.at + by, 0.3);
	};

	return (
		<div className='two-sides' ref={box} onPointerMove={follow}>
			<h1 className='sr-only'>
				{fullName}, {profile.role}
			</h1>
			<p className='sr-only'>{profile.work}</p>
			<div className='side front' aria-hidden='true'>
				<Title />
				<div className='collage'>
					<div className='wall'>
						{wall.map(({ Screen, images }, i) => (
							<div key={i}>
								{/* Twice, so the column can loop without a gap */}
								{[...images, ...images].map((image, k) => (
									<Screen key={k} image={image} sizes='(max-width: 760px) 42vw, 22vw' />
								))}
							</div>
						))}
					</div>
				</div>
			</div>
			<div className='side back' aria-hidden='true'>
				<Title />
				<div className='collage'>
					<Code snippet={searchAndStore} />
					<Code snippet={getUserById} />
				</div>
			</div>
			{[skills.front, skills.back].map(({ title, main }, i) => (
				<div key={title} className={i ? 'list back' : 'list front'}>
					<h2>{title}</h2>
					<SkillList skills={main} />
				</div>
			))}
			<ContactButtons />
			<div
				ref={edge}
				className='edge'
				role='slider'
				tabIndex={0}
				aria-label='Move between front end and back end'
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={50}
				onKeyDown={press}
				onPointerDown={(event) => {
					split.current.held = true;
					event.currentTarget.setPointerCapture(event.pointerId);
				}}
				onPointerUp={() => void (split.current.held = false)}
				onPointerCancel={() => void (split.current.held = false)}
			>
				<i />
			</div>
		</div>
	);
}
