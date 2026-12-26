import { profile } from '@/content/profile';

export const ContactButtons = () => (
	<div className='actions'>
		<a className='button' href={profile.whatsapp} target='_blank' rel='noopener noreferrer'>
			WhatsApp me
		</a>
		<a className='button line' href={`mailto:${profile.email}`}>
			Email me
		</a>
	</div>
);
