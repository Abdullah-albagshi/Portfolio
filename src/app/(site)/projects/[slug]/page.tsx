import type { Metadata } from 'next';
import { projects } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const project = projects.find((p) => p.slug === slug);
	return { title: project?.title, description: project?.summary, alternates: { canonical: `/projects/${slug}` } };
}

export default function ProjectPage() {
	return null;
}
