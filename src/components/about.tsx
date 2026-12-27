import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { useRef } from 'react';
import { jobs, profile, skills, studies } from '@/content/profile';
import { projects } from '@/content/projects';
import { paths, projectPath } from '@/lib/routes';
import { Art } from './art';
import { SkillList } from './skill-list';
import { TwoSides } from './two-sides';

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
			gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
				gsap.utils.toArray<HTMLElement>('.card').forEach((card) => {
					gsap.from(card.querySelectorAll('.layers > *'), {
						yPercent: 45,
						opacity: 0,
						duration: 1.1,
						stagger: 0.08,
						ease: 'expo.out',
						scrollTrigger: { scroller: sheet.current, trigger: card, start: 'top 85%' },
					});
				});
				gsap.utils.toArray<HTMLElement>('.skills ul').forEach((list) => {
					gsap
						.timeline({ scrollTrigger: { scroller: sheet.current, trigger: list, start: 'top 88%' } })
						.from(list.children, { scaleX: 0.3, opacity: 0, duration: 0.9, stagger: 0.04, ease: 'expo.out' })
						.from(
							list.querySelectorAll('svg'),
							{ scale: 0, rotation: -90, duration: 0.8, stagger: 0.04, ease: 'back.out(2)', clearProps: 'all' },
							0.15,
						);
				});
			});
		},
		{ scope: sheet },
	);

	return (
		<section ref={sheet} className='sheet about' aria-label='About' tabIndex={-1} inert={!active}>
			<TwoSides active={active} />
			<div className='story projects'>
				<h2>Projects</h2>
				<div className='cards'>
					{projects.map(({ slug, title, summary, cover }, i) => (
						<Link key={slug} className='card' href={projectPath(i)} scroll={false}>
							<Art art={cover} index={i} />
							<h3>{title}</h3>
							<p>{summary}</p>
						</Link>
					))}
				</div>
			</div>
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
			<div className='skills'>
				{Object.entries(skills).map(([group, { title, main, more }]) => (
					<div key={group} className={group}>
						<h2>{title}</h2>
						<div>
							<SkillList skills={main} />
							{more.length > 0 && <SkillList skills={more} small />}
						</div>
					</div>
				))}
			</div>
			<Link className='next to-work' href={paths.work} scroll={false}>
				<b>PROJECTS</b>
			</Link>
		</section>
	);
}
