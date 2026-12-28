import type { Metadata } from 'next';
import { fullName } from '@/content/profile';

export const metadata: Metadata = {
	title: 'Contact',
	description: `Send ${fullName} a message on WhatsApp or by email.`,
	alternates: { canonical: '/contact' },
};

export default function ContactPage() {
	return null;
}
