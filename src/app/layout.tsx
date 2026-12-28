import type { Metadata, Viewport } from 'next';
import { Anybody, Geist_Mono } from 'next/font/google';
import { fullName, profile } from '@/content/profile';
import { introScript } from '@/lib/intro-script';
import { siteUrl } from '@/lib/site-url';
import { themeCss, themes, themeScript } from '@/lib/themes';
import './globals.css';

const anybody = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anybody' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

const title = `${fullName}, ${profile.role}`;

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: { default: title, template: `%s | ${fullName}` },
	description: profile.intro,
	openGraph: { type: 'website', siteName: fullName, title, description: profile.intro },
	twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: themes.mixed.ground };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		// The script sets the saved colors and the intro before React starts, so the attributes may differ from the server's
		<html lang='en' className={`${anybody.variable} ${geistMono.variable}`} suppressHydrationWarning>
			<head>
				<style dangerouslySetInnerHTML={{ __html: themeCss }} />
				<script dangerouslySetInnerHTML={{ __html: themeScript + ';' + introScript }} />
			</head>
			<body>{children}</body>
		</html>
	);
}
