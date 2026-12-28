import { Portfolio } from '@/components/portfolio';

/** The pages below only add their address and metadata. The site itself lives here, so it can animate between them. */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<>
			<Portfolio />
			{children}
		</>
	);
}
