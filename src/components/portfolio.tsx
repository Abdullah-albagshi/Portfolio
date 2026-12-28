'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createMotion, sceneFor, type Motion } from '@/lib/motion';
import { parseRoute } from '@/lib/routes';
import { themes } from '@/lib/themes';
import { useTheme } from '@/lib/use-theme';
import { About } from './about';
import { Contact } from './contact';
import { Header } from './header';
import { ProjectPage } from './project-page';
import { Stage } from './stage';

/**
 * The whole site. It stays mounted while the address changes, so moving between
 * pages is one continuous animation. The address decides what is on screen.
 */
export function Portfolio() {
	const pathname = usePathname();
	const router = useRouter();
	const theme = useTheme();
	const root = useRef<HTMLDivElement>(null);
	const motion = useRef<Motion>(null);
	const [scene, setScene] = useState(() => sceneFor(parseRoute(pathname)));
	const { view, current, open, shown, veiled } = scene;

	const [start] = useState({ pathname, colors: groundOf(current) });
	useLayoutEffect(() => {
		const created = createMotion(root.current!, {
			route: parseRoute(start.pathname),
			commit: (next) => flushSync(() => setScene(next)),
			navigate: (path) => router.push(path, { scroll: false }),
		});
		motion.current = created;
		return () => created.destroy();
	}, [router, start]);

	useEffect(() => {
		// Outside the effect, because the movement renders its first scene synchronously
		queueMicrotask(() => motion.current?.go(parseRoute(pathname)));
	}, [pathname]);

	useEffect(() => motion.current?.recolor(), [theme]);

	useEffect(() => {
		const { ground, looks } = themes[theme];
		document
			.querySelector('meta[name=theme-color]')
			?.setAttribute('content', view === 'work' ? looks[current].ground : ground);
	}, [theme, view, current]);

	return (
		<div
			ref={root}
			className='site'
			data-view={view}
			data-shown={shown || undefined}
			data-veiled={veiled || undefined}
			style={start.colors}
		>
			<Header view={view} />
			<main>
				<About active={view === 'about'} />
				<Stage
					active={view === 'work'}
					current={current}
					open={open}
					onStep={(direction) => motion.current?.step(direction)}
				/>
				{shown && <ProjectPage key={current} index={current} active={view === 'work'} />}
				<Contact active={view === 'contact'} />
			</main>
			<div className='ring' aria-hidden='true'>
				Open
			</div>
		</div>
	);
}

/** The first colors, before the motion code takes over these two variables */
const groundOf = (index: number) =>
	({ '--ground': `var(--ground-${index})`, '--ink': `var(--ink-${index})` }) as React.CSSProperties;
