import { Hero } from '@/components/Hero';
import { Expertise } from '@/components/Expertise';
import { Librairie } from '@/components/Librairie';
import { Catalogue } from '@/components/Catalogue';
import { PreuveSociale } from '@/components/PreuveSociale';
import { ContactFaq } from '@/components/ContactFaq';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Expertise />
      <Librairie />
      <Catalogue />
      <PreuveSociale />
      <ContactFaq />
    </>
  );
}
