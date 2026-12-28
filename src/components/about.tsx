import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useRef } from 'react';
import { jobs, profile, studies } from '@/content/profile';
import { revealOnScroll } from '@/lib/reveal';
import { paths } from '@/lib/routes';
import { Hero } from './hero';
import { Skills } from './skills';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function About({ active }: { active: boolean }) {
	const sheet = useRef<HTMLElement>(null);

	useGSAP(
		() => {
			// The header shows the name once the big one has scrolled under it
			const site = sheet.current!.closest('.site')!;
			ScrollTrigger.create({
				scroller: sheet.current,
				trigger: '.full-name',
				start: 'bottom 80px',
				end: () => ScrollTrigger.maxScroll(sheet.current!) + 1,
				onToggle: ({ isActive }) => site.classList.toggle('named', isActive),
			});
			gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => revealOnScroll(sheet.current!));
		},
		{ scope: sheet },
	);

	return (
		<section ref={sheet} className='sheet about' aria-label='About' tabIndex={-1} inert={!active}>
			<Hero active={active} />
			<div className='story'>
				<p className='intro'>{profile.intro}</p>
			</div>
			<div className='story'>
				<h2>Experience</h2>
				{jobs.map((job) => (
					<article className='entry' key={job.company}>
						<p className='period'>{job.years}</p>
						<div>
							<h3>{job.company}</h3>
							<p className='position'>{job.title}</p>
						</div>
						<div className='details'>
							{job.text && <p>{job.text}</p>}
							{job.built?.map((item) => (
								<div key={item.title}>
									<h4>{item.title}</h4>
									<p>{item.text}</p>
								</div>
							))}
						</div>
					</article>
				))}
				<h2 className='apart'>Study</h2>
				{studies.map((study) => (
					<article className='entry' key={study.title}>
						<p className='period'>{study.years}</p>
						<h3>{study.title}</h3>
						<p className='position'>{study.school}</p>
					</article>
				))}
			</div>
			<Skills active={active} />
			<Link className='next to-work' href={paths.work} scroll={false}>
				<b>PROJECTS</b>
			</Link>
		</section>
	);
}
