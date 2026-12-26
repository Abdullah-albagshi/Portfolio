import type { Metadata } from 'next';
import { projects } from '@/content/projects';

export const metadata: Metadata = {
	title: 'Projects',
	description: `Work by a full stack developer: ${projects.map((project) => project.title).join(', ')}.`,
	alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
	return null;
}
