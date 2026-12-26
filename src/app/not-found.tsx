import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
	return (
		<main className='not-found'>
			<h1>Page not found</h1>
			<p>The link may be old, or the address has a typo.</p>
			<div className='actions'>
				<Link className='button' href='/'>
					Go to the start
				</Link>
				<Link className='button line' href='/projects'>
					See the projects
				</Link>
			</div>
		</main>
	);
}
