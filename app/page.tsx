import HomeHero from '@/components/home/HomeHero';
import HomeExperience from '@/components/home/HomeExperience';
import HomeProjects from '@/components/home/HomeProjects';
import HomeCertificates from '@/components/home/HomeCertificates';
import HomeContact from '@/components/home/HomeContact';

// Home shows only the key points of each part. Details live on their own pages.
export default function Home() {
  return (
    <div data-snap-page>
      <HomeHero />
      <HomeExperience />
      <HomeProjects />
      <HomeCertificates />
      <HomeContact />
    </div>
  );
}
