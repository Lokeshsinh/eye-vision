import ContactBanner from './ContactBanner';
import ContactPage from './ContactPage';
import ContactCamera from './ContactCamara';
import ContactCta from '../cta/ContactCta';

function ContactUs() {
    return (
        <>
            <ContactBanner />
            <ContactCamera />
            <ContactPage />
            <ContactCta />
        </>
    );
}

export default ContactUs;