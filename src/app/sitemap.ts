import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { paths, projectPath } from '@/lib/routes';
import { siteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
	return [...Object.values(paths), ...projects.map((_, i) => projectPath(i))].map((path) => ({
		url: `${siteUrl}${path}`,
	}));
}
