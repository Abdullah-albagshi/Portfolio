import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { projects } from '@/content/projects';
import { paths, projectPath } from '@/lib/routes';
import { Browser, Code, Phone } from './screens';

export function ProjectPage({ index, active }: { index: number; active: boolean }) {
	const { title, summary, facts, site, code, posters, gallery } = projects[index];
	const next = projects[index + 1];
	const nextColors = (
		next
			? { '--next': `var(--ground-${index + 1})`, '--next-ink': `var(--ink-${index + 1})` }
			: { '--next': 'var(--sheet)', '--next-ink': 'var(--sheet-ink)' }
	) as CSSProperties;
	return (
		<article className='project' inert={!active}>
			<h1 className='sr-only' tabIndex={-1}>
				{title}
			</h1>
			<div className='facts'>
				<p className='summary'>{summary}</p>
				<div>
					<ul>
						{facts.map((fact) => (
							<li key={fact}>{fact}</li>
						))}
					</ul>
					{site && (
						<a className='text-link' href={site} target='_blank' rel='noopener noreferrer'>
							Open the live site
						</a>
					)}
					{code && (
						<a className='text-link' href={code} target='_blank' rel='noopener noreferrer'>
							See the code on GitHub
						</a>
					)}
					<Link className='text-link' href={paths.work} scroll={false}>
						Back to all projects
					</Link>
				</div>
			</div>
			{posters && (
				<div className='posters'>
					{posters.map((poster) => (
						<Image
							key={poster.src}
							src={poster}
							alt={`${title} screens on phones and tablets`}
							sizes='(max-width: 1040px) 47vw, 480px'
						/>
					))}
				</div>
			)}
			<div
				className='gallery'
				data-kind={gallery.kind}
				data-columns={gallery.kind === 'phones' && gallery.images.length % 4 === 0 ? 4 : undefined}
			>
				{gallery.kind === 'phones' &&
					gallery.images.map((image) => (
						<Phone key={image.src} image={image} alt={`${title} app screen`} sizes='(max-width: 760px) 30vw, 190px' />
					))}
				{gallery.kind === 'screens' &&
					gallery.images.map((image) => (
						<Browser key={image.src} image={image} alt={`${title} website`} sizes='(max-width: 1040px) 94vw, 990px' />
					))}
				{gallery.kind === 'code' && gallery.snippets.map((snippet) => <Code key={snippet.file} snippet={snippet} />)}
			</div>
			<Link className='next' href={next ? projectPath(index + 1) : paths.contact} scroll={false} style={nextColors}>
				{next && <span>Next project</span>}
				<b>{next ? next.lines.join('\n') : 'CONTACT'}</b>
			</Link>
		</article>
	);
}
