import type { StaticImageData } from 'next/image';
import eduHome from '@/images/edu-home.webp';
import eduList from '@/images/edu-list.webp';
import epLibrary from '@/images/ep-library.webp';
import epNext from '@/images/ep-next.webp';
import epUpcoming from '@/images/ep-upcoming.webp';
import groceries from '@/images/groceries.webp';
import home from '@/images/home.webp';
import purchases from '@/images/purchases.webp';
import report from '@/images/report.webp';
import shopHome from '@/images/shop-home.webp';
import shopItem from '@/images/shop-item.webp';
import shopList from '@/images/shop-list.webp';
import shopping from '@/images/shopping.webp';
import stc from '@/images/stc.webp';
import { searchAndStore, searchHeader, type Snippet } from './snippets';

/** What the cover shows: phone screens, browser screens, one picture edge to edge, or code. */
export type Art =
	| { kind: 'phones'; images: StaticImageData[] }
	| { kind: 'screens'; images: StaticImageData[] }
	| { kind: 'full'; image: StaticImageData }
	| { kind: 'code'; snippets: [Snippet, Snippet] };

export type Project = {
	slug: string;
	title: string;
	/** Uppercase lines of the giant title */
	lines: string[];
	summary: string;
	facts: string[];
	site?: string;
	code?: string;
	cover: Art;
	gallery: Art;
};

export const projects: Project[] = [
	{
		slug: 'education-gate',
		title: 'Education Gate',
		lines: ['EDUCATION', 'GATE'],
		summary:
			'The one portal for Ministry of Education services in Saudi Arabia, for students, parents, teachers and staff. I work on its student services.',
		facts: [
			'Senior Frontend Developer',
			'Tatweer Educational Technologies',
			'React',
			'React Query',
			'Live in production',
		],
		site: 'https://edugate.moe.gov.sa/',
		cover: { kind: 'screens', images: [eduList, eduHome] },
		gallery: { kind: 'screens', images: [eduHome] },
	},
	{
		slug: 'stc-business',
		title: 'stc Business',
		lines: ['STC', 'BUSINESS'],
		summary:
			'The rebuilt portal where stc business customers sign in and manage their services, with a new identity and interface.',
		facts: ['Senior Frontend Developer', 'stc', 'React', 'Live in production'],
		site: 'https://business.stc.com.sa/content/cxp-wp/sa/en/home/login.html',
		cover: { kind: 'full', image: stc },
		gallery: { kind: 'screens', images: [stc] },
	},
	{
		slug: 'our-home',
		title: 'Our Home',
		lines: ['OUR HOME'],
		summary: 'A shared home app for a family: groceries, spending, warranties, to-dos and chat.',
		facts: ['Next.js', 'Supabase', 'Tailwind CSS'],
		site: 'https://home-app-orcin.vercel.app/',
		code: 'https://github.com/Abdullah-albagshi/Our-Home',
		cover: { kind: 'phones', images: [groceries, home, purchases, report] },
		gallery: { kind: 'phones', images: [shopping, home, purchases] },
	},
	{
		slug: 'episodic',
		title: 'Episodic',
		lines: ['EPISODIC'],
		summary: 'A TV and movie tracker that works offline and imports your TV Time history.',
		facts: ['Next.js', 'TanStack Query', 'Zustand', 'Supabase'],
		site: 'https://episodic-eta.vercel.app/',
		code: 'https://github.com/Abdullah-albagshi/episodic',
		cover: { kind: 'phones', images: [epUpcoming, epNext, epLibrary] },
		gallery: { kind: 'phones', images: [epNext, epLibrary, epUpcoming] },
	},
	{
		slug: 'online-shop',
		title: 'Online Shop',
		lines: ['ONLINE', 'SHOP'],
		summary: 'An e-commerce site with categories, product pages and a cart that remembers what you picked.',
		facts: ['Next.js', 'Tailwind CSS', 'shadcn/ui'],
		site: 'https://next-js-e-commerce-eta-orpin.vercel.app/',
		code: 'https://github.com/Abdullah-albagshi/nextJs-eCommerce',
		cover: { kind: 'screens', images: [shopHome, shopList] },
		gallery: { kind: 'screens', images: [shopItem] },
	},
	{
		slug: 'podcast-search',
		title: 'Podcast Search',
		lines: ['PODCAST', 'SEARCH'],
		summary: 'Search podcasts and episodes from iTunes, with its own API and database behind it.',
		facts: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL'],
		code: 'https://github.com/Abdullah-albagshi/itunes-podcast-search-ui',
		cover: { kind: 'code', snippets: [searchHeader, searchAndStore] },
		gallery: { kind: 'code', snippets: [searchAndStore, searchHeader] },
	},
];
