import Link from 'next/link';
import { fullName, profile } from '@/content/profile';
import { paths, type View } from '@/lib/routes';
import { ThemePicker } from './theme-picker';

const items: { view: View; label: string }[] = [
	{ view: 'about', label: 'About' },
	{ view: 'work', label: 'Projects' },
	{ view: 'contact', label: 'Contact' },
];

export function Header({ view }: { view: View }) {
	const toTop = () => document.querySelector(`.sheet.${view}`)?.scrollTo({ top: 0, behavior: 'smooth' });
	return (
		<header className='header'>
			<Link className='name' href={paths.about} scroll={false} aria-label={`${fullName}, back to the start`}>
				<span className='long'>
					{profile.first}
					<br />
					{profile.last}
				</span>
				<span className='short'>
					{profile.first[0]}
					{profile.last[0]}
				</span>
			</Link>
			<nav aria-label='Main'>
				{items.map((item) => (
					<Link
						key={item.view}
						href={paths[item.view]}
						scroll={false}
						className={item.view === 'contact' ? 'nav-link pill' : 'nav-link'}
						aria-current={item.view === view ? 'page' : undefined}
						onClick={item.view === view ? toTop : undefined}
					>
						<span>{item.label}</span>
					</Link>
				))}
				<ThemePicker />
			</nav>
		</header>
	);
}
