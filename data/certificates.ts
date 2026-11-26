export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  /** Leave undefined when the certificate shows no date */
  issued?: string;
  credentialId?: string;
  /** Public verification page from the issuer, when one exists */
  verifyUrl?: string;
  /** Image in /public/certificates */
  image: string;
  topics?: string[];
}

export const certificates: Certificate[] = [
  {
    id: 'dicoding-android-expert',
    title: 'Menjadi Android Developer Expert',
    issuer: 'Dicoding Indonesia (Google Developers Authorized Training Partner)',
    issued: 'Nov 2022',
    credentialId: '2VX3YJNENPYQ',
    verifyUrl: 'https://www.dicoding.com/certificates/2VX3YJNENPYQ',
    image: '/certificates/dicoding-android-expert.jpg',
    topics: ['Clean Architecture', 'Reactive Programming', 'Dependency Injection', 'Modularization', 'CI', 'Performance', 'Security'],
  },
  {
    id: 'arkademy-android',
    title: 'Android Developer Bootcamp',
    issuer: 'Arkademy Tech Academy',
    credentialId: 'ARK401',
    image: '/certificates/arkademy-android.jpg',
    topics: ['Software Engineering Bootcamp', 'Android Developer'],
  },
];
