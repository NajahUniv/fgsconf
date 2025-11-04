import Hero from '@/components/Hero';
import HomeContent from '@/components/HomeContent';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'International Conference for Graduate Students | FGS 2026',
  description: 'Graduate Students\' Visions for the Future - Join us April 12-13, 2026 at Prince Turki Theater, An-Najah National University.',
};

export default async function Home() {
  return (
    <>
      <Hero />
      <HomeContent />
    </>
  );
}
