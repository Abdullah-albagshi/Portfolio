import { projects } from '@/content/projects';

export type View = 'about' | 'work' | 'contact';
export type Route = { view: View; project: number | null };

export const paths = { about: '/', work: '/projects', contact: '/contact' } satisfies Record<View, string>;
export const projectPath = (index: number) => `/projects/${projects[index].slug}`;

export const parseRoute = (pathname: string): Route => {
	const [section, slug] = pathname.split('/').filter(Boolean);
	if (section === 'contact') return { view: 'contact', project: null };
	if (section !== 'projects') return { view: 'about', project: null };
	const project = projects.findIndex((p) => p.slug === slug);
	return { view: 'work', project: project < 0 ? null : project };
};
