export interface Achievement {
  id: string;
  year: string;
  /** What it was: the event or award */
  title: string;
  /** Who held it, where */
  organizer: string;
  /** Paper presented or published, if any */
  paper?: string;
  links?: { label: string; url: string }[];
}

export const scopusProfileUrl = 'https://www.scopus.com/authid/detail.uri?authorId=57210115322';

export const achievements: Achievement[] = [
  {
    id: 'diabetes-2020',
    year: '2020',
    title: 'Published paper, Scopus-indexed journal',
    organizer: 'Scopus',
    paper: 'Modeling of diabetes mellitus risk based on consumption of salt, sugar, and fat factors using local linear estimator',
    links: [{ label: 'Read paper', url: 'https://bit.ly/4jgntZk' }],
  },
  {
    id: 'istec-2019',
    year: '2019',
    title: 'Presenter, ISTEC international conference',
    organizer: 'Universitas Islam Indonesia (UII), Yogyakarta',
    paper: 'Estimating mean arterial pressure affected by stress scores using spline nonparametric regression model approach',
    links: [{ label: 'Read paper', url: 'http://bit.ly/43qfEul' }],
  },
  {
    id: 'basic-2019',
    year: '2019',
    title: 'Presenter, BASIC Science international conference',
    organizer: 'Universitas Brawijaya (UB), Malang',
    paper: 'Modeling of poverty percentage of non-food per capita expenditures in Indonesia using least square spline estimator',
    links: [{ label: 'Read paper', url: 'https://bit.ly/4jbfUmD' }],
  },
  {
    id: 'olympiad-2015',
    year: '2015',
    title: '2nd place, computer olympiad',
    organizer: 'Madiun city level',
  },
];
