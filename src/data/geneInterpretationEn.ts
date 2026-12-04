// English interpretation copy for the eight gene loci. Replaces the former
// one-size-fits-all paragraph; each entry states its own mechanism, what the
// cited study does and does not show, and how to use the result in breeding.

export const geneInterpretationEn: Record<string, string> = {
  LDHA:
    'LDHA encodes a key glycolytic enzyme and is plausibly linked to anaerobic energy supply during short bursts of flight. Read the result by first identifying which variant was tested and which genotype the bird carries, then check whether that genotype has been associated with racing performance in pigeon studies. The evidence is a statistical association, not a conversion into speed or placings. In practice, treat it as one reference locus in a multi-gene panel, alongside race results, pedigree and training records.',
  DRD4:
    'DRD4 is involved in dopamine signaling and has been linked to motivation and exploratory behavior. Behavioral traits are strongly shaped by environment and training, so a single locus explains little on its own; when a report claims one genotype makes a bird "smarter" or a better homer, ask for the evidence grade and independent replication. For selection, compare offspring raised and trained under similar conditions rather than culling on genotype alone.',
  CRY1:
    'CRY1 is a core clock gene involved in circadian regulation. It is not the same thing as magnetoreception: the magnetoreception candidate in birds is CRY4, not CRY1. Do not extend a circadian role into a navigation claim. If lighting or training schedules in the loft are irregular, environmental variation can easily swamp any genotype effect, which is one reason rhythm-related loci are hard to validate on their own.',
  MSTN:
    'MSTN negatively regulates skeletal muscle growth, and loss-of-function variants cause muscle hypertrophy in mammals. In pigeons, the published work is mainly a polymorphism survey across breeds, without a racing-performance association. An MSTN result therefore answers "which variant is present", not "how fast is this bird". In racing pigeons, excessive muscle bulk is not automatically an advantage over long distances; interpret alongside body type, race results and stamina.',
  'F-KER':
    'F-KER encodes a feather keratin and contributes to the structural proteins of the feather. The link between feather traits and flight performance is indirect, and the pigeon study available is a polymorphism survey rather than a performance association. Treat it as a feather-quality marker, not a flight-ability index. If feather quality is a problem in the loft, check nutrition, parasites and moult management before reaching for genotype differences.',
  LRP8:
    'LRP8 is involved in lipid metabolism and energy transport and is one of the candidate loci in racing-pigeon performance research. Kulig 2025 reported GSR and LRP8 in the same study, but the mechanisms differ: LRP8 sits closer to lipid and energy transport, GSR to antioxidant defense. Read LRP8 as part of a metabolic panel rather than as a stand-alone "endurance gene"; pairing it with GSR is more informative than either locus alone.',
  GSR:
    'GSR (glutathione reductase) recycles oxidized glutathione and supports cellular antioxidant capacity; under hard flight and heat stress, antioxidant efficiency may influence recovery. Kulig 2025 reported an association between the GSR/LRP8 region and racing performance — a candidate-gene association, not proof of causation. In practice, evaluate GSR alongside training load, recovery speed and health records rather than using it as a stand-alone selection criterion.',
  CASK:
    'CASK is involved in synaptic development and signaling, and pigeon work has reported a polymorphism, but the performance link is secondary or preliminary evidence. Its value sits in neurodevelopment and cognition, not in a direct speed or endurance claim. If a report ties CASK to "intelligence" or homing ability, ask for the specific study and effect size, and read it at a low evidence grade.',
};
