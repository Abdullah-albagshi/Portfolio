import Image from 'next/image';
import Link from 'next/link';
import { useSyncExternalStore, type CSSProperties } from 'react';
import { projects, type Art as ArtContent } from '@/content/projects';
import { paths, projectPath } from '@/lib/routes';
import { Browser, Code, Phone } from './screens';

const place = (left: number, top: number, rotate: number) => ({
	style: { left: `${left}%`, top: `${top}%`, rotate: `${rotate}deg` },
	depth: ((left % 7) + 3) / 10,
});

/** The tilted screens on a cover. The blurred backdrop repeats them as plain shapes. */
function Art({ art, index, ghost }: { art: ArtContent; index: number; ghost?: boolean }) {
	const shared = { ghost, sizes: '(max-width: 760px) 60vw, 40vw' };
	const colors = {
		'--cover': `var(--${ghost ? 'ground' : 'cover'}-${index})`,
		'--shape': `var(--shape-${index})`,
	} as CSSProperties;
	return (
		<div className='art' style={colors}>
			<div className='layers'>
				{art.kind === 'phones' &&
					art.images.map((image, i, { length }) => (
						<Phone
							key={image.src}
							image={image}
							{...shared}
							sizes='(max-width: 760px) 32vw, 15vw'
							{...place(length > 3 ? 4 + i * 23 : 8 + i * 30, i % 2 ? 3 : 22, 10)}
						/>
					))}
				{art.kind === 'screens' && (
					<>
						<Browser image={art.images[0]} {...shared} {...place(34, 2, -8)} />
						<Browser image={art.images[1]} {...shared} {...place(5, 30, -8)} />
					</>
				)}
				{art.kind === 'full' && !ghost && (
					<Image className='full' src={art.image} alt='' sizes='100vw' loading='eager' />
				)}
				{art.kind === 'code' && (
					<>
						<Code snippet={art.snippets[0]} ghost={ghost} {...place(44, 40, -8)} />
						<Code snippet={art.snippets[1]} ghost={ghost} {...place(6, 10, -8)} />
					</>
				)}
			</div>
		</div>
	);
}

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
