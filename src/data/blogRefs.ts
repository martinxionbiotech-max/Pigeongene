// References shown at the end of blog posts. Every PMID here was resolved
// through NCBI E-utilities; pathogen entries are reused from pathogenRefs.ts
// (verified 2026-11-24) so the same paper is not described two different ways.

import { pathogenRefs, type PathogenRef } from './pathogenRefs';

export type BlogRef = PathogenRef;

const fromPathogens = (key: string): BlogRef[] => pathogenRefs[key] ?? [];

const refs: Record<string, BlogRef[]> = {
  'adenovirus-testing': fromPathogens('ge-xian-bingdu'),
  'circovirus-immune': fromPathogens('ge-yuanhuan-bingdu'),
  'pmv-virus-testing': fromPathogens('xinchengyi-bingdu'),
  'quarantine-checklist': [
    ...fromPathogens('ge-yuanhuan-bingdu'),
    ...fromPathogens('ge-xian-bingdu'),
  ],
  'virus-surveillance-plan': [
    ...fromPathogens('ge-yuanhuan-bingdu'),
    ...fromPathogens('ge-lunzhuang-bingdu'),
  ],
  'pathogen-testing-practical-guide': [
    ...fromPathogens('ge-xian-bingdu'),
    ...fromPathogens('ge-lunzhuang-bingdu'),
  ],
  'dna-id-kinship': [
    {
      pmid: '28449233',
      title:
        'An evaluation of the International Society for Animal Genetics recommended parentage and identification panel for the domestic pigeon (Columba livia domestica)',
      journal: 'Animal Genetics',
      year: '2017',
    },
    {
      pmid: '35885956',
      title:
        'Genetic structure of racing pigeons (Columba livia) kept in Poland based on microsatellite markers',
      journal: 'Genes',
      year: '2022',
    },
  ],
  'dna-sexing-guide': [
    {
      pmid: '42718416',
      title:
        'Molecular vs. endoscopic sexing of domestic pigeons (Columba livia domestica): accuracy, sample type, and practical recommendations for bird sexing',
      journal: 'Frontiers in Veterinary Science',
      year: '2026',
    },
  ],
  'inbreeding-depression': [
    {
      pmid: '27588754',
      title:
        'Feral pigeons (Columba livia) prefer genetically similar mates despite inbreeding depression',
      journal: 'PLOS ONE',
      year: '2016',
    },
  ],
  'ldha-gene-sprint': [
    {
      pmid: '29775483',
      title: 'LDHA gene is associated with pigeon survivability during racing competitions',
      journal: 'PLOS ONE',
      year: '2018',
    },
  ],
  'performance-genes-explained': [
    {
      pmid: '35505002',
      title: 'Prospective study relating genotype profiles with race performance in racing pigeons',
      journal: 'Journal of Applied Genetics',
      year: '2022',
    },
    {
      pmid: '29775483',
      title: 'LDHA gene is associated with pigeon survivability during racing competitions',
      journal: 'PLOS ONE',
      year: '2018',
    },
    {
      pmid: '26202371',
      title: 'Polymorphism in dopamine receptor D4 gene is associated with pigeon racing performance',
      journal: 'Animal Genetics',
      year: '2015',
    },
    {
      pmid: '34573598',
      title: 'CRY1 gene polymorphism and racing performance of homing pigeons',
      journal: 'Animals',
      year: '2021',
    },
  ],
  'flight-gene-report-guide': [
    {
      pmid: '35505002',
      title: 'Prospective study relating genotype profiles with race performance in racing pigeons',
      journal: 'Journal of Applied Genetics',
      year: '2022',
    },
    {
      pmid: '29775483',
      title: 'LDHA gene is associated with pigeon survivability during racing competitions',
      journal: 'PLOS ONE',
      year: '2018',
    },
    {
      pmid: '26202371',
      title: 'Polymorphism in dopamine receptor D4 gene is associated with pigeon racing performance',
      journal: 'Animal Genetics',
      year: '2015',
    },
  ],
  'qpcr-biosafety': [
    {
      pmid: '19246619',
      title:
        'The MIQE guidelines: minimum information for publication of quantitative real-time PCR experiments',
      journal: 'Clinical Chemistry',
      year: '2009',
    },
  ],
  'report-reading-guide': [
    {
      pmid: '35505002',
      title: 'Prospective study relating genotype profiles with race performance in racing pigeons',
      journal: 'Journal of Applied Genetics',
      year: '2022',
    },
    {
      pmid: '29775483',
      title: 'LDHA gene is associated with pigeon survivability during racing competitions',
      journal: 'PLOS ONE',
      year: '2018',
    },
  ],
  'sampling-guide': [
    {
      pmid: '42718416',
      title:
        'Molecular vs. endoscopic sexing of domestic pigeons (Columba livia domestica): accuracy, sample type, and practical recommendations for bird sexing',
      journal: 'Frontiers in Veterinary Science',
      year: '2026',
    },
    {
      pmid: '42955174',
      title:
        'Fast and efficient sexing of fifty parrot species with high-resolution melting analysis using feather lysate',
      journal: 'Molecular Biology Reports',
      year: '2026',
    },
  ],
};

export const blogRefs: Record<string, BlogRef[]> = refs;
