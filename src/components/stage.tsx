import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { projects } from '@/content/projects';
import { paths, projectPath } from '@/lib/routes';
import { Art } from './art';

type StageProps = { active: boolean; current: number; open: boolean; onStep: (direction: number) => void };

/** One project in focus at a time. Its title is solid on the ground and an outline where it crosses the cover. */
export function Stage({ active, current, open, onStep }: StageProps) {
	const touch = useSyncExternalStore(
		() => () => {},
		() => matchMedia('(hover: none)').matches,
		() => false,
	);
	const reachable = (index: number) => (!open && Math.abs(index - current) === 1 ? 0 : -1);
	return (
		<section className='stage' aria-label='Projects' inert={!active}>
			<div className='backdrop' aria-hidden='true'>
				{projects.map((project, i) => (
					<Art key={project.slug} art={project.cover} index={i} ghost />
				))}
			</div>
			<div className='titles solid' aria-hidden='true'>
				{projects.map((project, i) => (
					<span key={project.slug} data-now={i === current || undefined}>
						{project.lines.join('\n')}
					</span>
				))}
			</div>
			<div className='cover'>
				{projects.map((project, i) => (
					<div key={project.slug} className='pane' data-now={i === current || undefined}>
						<Art art={project.cover} index={i} />
						{!open && (
							<Link
								className='hit'
								href={projectPath(i)}
								scroll={false}
								aria-label={`Open ${project.title}`}
								tabIndex={i === current ? 0 : -1}
							/>
						)}
					</div>
				))}
			</div>
			<div className='titles line'>
				{projects.map((project, i) => (
					<button
						key={project.slug}
						type='button'
						data-project
						data-now={i === current || undefined}
						tabIndex={reachable(i)}
						aria-label={`Go to ${project.title}`}
						onClick={() => onStep(i - current)}
					>
						{project.lines.join('\n')}
					</button>
				))}
				<Link href={paths.about} scroll={false} data-end tabIndex={reachable(-1)}>
					ABOUT
				</Link>
				<Link href={paths.contact} scroll={false} data-end tabIndex={reachable(projects.length)}>
					CONTACT
				</Link>
			</div>
			<p className='count' aria-live='polite'>
				<b>{current + 1}</b> / {projects.length}
				<span className='sr-only'> {projects[current].title}</span>
			</p>
			<p className='hint'>{touch ? 'Swipe to browse, tap to open' : 'Scroll to browse, click to open'}</p>
		</section>
	);
}
