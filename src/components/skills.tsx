import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { skills } from '@/content/profile';
import { reducedMotion } from '@/lib/motion';
import { SkillLogo } from './skill-list';

gsap.registerPlugin(useGSAP);

const groups = Object.values(skills).map(({ title, main, more }) => ({ title, names: [...main, ...more] }));
const all = groups.flatMap(({ names }) => names);

/** Seconds each skill stays in focus */
const PAUSE = 1.4;
/** Steps along the list, so that all three groups get their turn */
const STEP = 7;

/** Logos in a row for each group. The skill in focus is written large, and the focus moves on until someone picks a logo. */
export function Skills({ active }: { active: boolean }) {
	const box = useRef<HTMLDivElement>(null);
	const label = useRef<HTMLElement>(null);
	const [current, setCurrent] = useState(all[0]);
	const [held, setHeld] = useState(false);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
		observer.observe(box.current!);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!active || !visible || held || reducedMotion()) return;
		const timer = setInterval(() => setCurrent((name) => all[(all.indexOf(name) + STEP) % all.length]), PAUSE * 1000);
		return () => clearInterval(timer);
	}, [active, visible, held]);

	useGSAP(
		() => {
			if (reducedMotion()) return;
			gsap.fromTo(
				label.current,
				{ yPercent: 100, '--w': 60 },
				{ yPercent: 0, '--w': 118, duration: 0.7, ease: 'expo.out' },
			);
		},
		{ dependencies: [current] },
	);

	const pick = (name: string) => {
		setHeld(true);
		setCurrent(name);
	};

	return (
		<div ref={box} className='skills' onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
			<h2>Skills</h2>
			<p className='skill-name' aria-hidden='true'>
				<b ref={label}>{current}</b>
			</p>
			<div className='skill-groups'>
				{groups.map(({ title, names }) => (
					<div key={title}>
						<h3>{title}</h3>
						<ul>
							{names.map((name) => (
								<li key={name}>
									<button
										type='button'
										data-now={name === current || undefined}
										onPointerEnter={() => pick(name)}
										onFocus={() => pick(name)}
										onClick={() => pick(name)}
									>
										<SkillLogo name={name} />
										{name}
									</button>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</div>
	);
}
