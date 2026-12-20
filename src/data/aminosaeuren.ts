export type Klasse = 'essenziell' | 'bedingt' | 'nicht';
export type Seitenkette = 'unpolar' | 'aromatisch' | 'polar' | 'basisch' | 'sauer';

export interface Aminosaeure {
  name: string;
  kuerzel: string; // Dreibuchstabencode
  buchstabe: string; // Einbuchstabencode
  klasse: Klasse;
  seitenkette: Seitenkette;
  rolle: string;
}

export const klassen: Record<Klasse, string> = {
  essenziell: 'Essenziell',
  bedingt: 'Bedingt essenziell',
  nicht: 'Nicht essenziell',
};

export const aminosaeuren: Aminosaeure[] = [
  { name: 'Histidin', kuerzel: 'His', buchstabe: 'H', klasse: 'essenziell', seitenkette: 'basisch', rolle: 'Vorstufe von Histamin; Baustein von Carnosin und wichtig für die Sauerstoffbindung im Hämoglobin.' },
  { name: 'Isoleucin', kuerzel: 'Ile', buchstabe: 'I', klasse: 'essenziell', seitenkette: 'unpolar', rolle: 'Verzweigtkettig (BCAA); wird vor allem im Muskel verstoffwechselt und dient dort auch als Energiequelle.' },
  { name: 'Leucin', kuerzel: 'Leu', buchstabe: 'L', klasse: 'essenziell', seitenkette: 'unpolar', rolle: 'Verzweigtkettig (BCAA); stärkstes Signal für die Muskelproteinsynthese (über mTOR).' },
  { name: 'Lysin', kuerzel: 'Lys', buchstabe: 'K', klasse: 'essenziell', seitenkette: 'basisch', rolle: 'Vernetzt Kollagen, Vorstufe von Carnitin. In Getreide die knappste (limitierende) Aminosäure.' },
  { name: 'Methionin', kuerzel: 'Met', buchstabe: 'M', klasse: 'essenziell', seitenkette: 'unpolar', rolle: 'Schwefelhaltig; Startbaustein jeder Proteinkette und als SAM wichtigster Methylgruppen-Spender. Vorstufe von Cystein.' },
  { name: 'Phenylalanin', kuerzel: 'Phe', buchstabe: 'F', klasse: 'essenziell', seitenkette: 'aromatisch', rolle: 'Wird zu Tyrosin umgebaut und ist damit Ausgangsstoff für Dopamin, Noradrenalin und Adrenalin.' },
  { name: 'Threonin', kuerzel: 'Thr', buchstabe: 'T', klasse: 'essenziell', seitenkette: 'polar', rolle: 'Reichlich in Mucinen (Schleimschicht des Darms) enthalten; Baustein von Kollagen und Elastin.' },
  { name: 'Tryptophan', kuerzel: 'Trp', buchstabe: 'W', klasse: 'essenziell', seitenkette: 'aromatisch', rolle: 'Vorstufe von Serotonin und Melatonin; der Körper kann daraus auch Niacin (Vitamin B3) bilden.' },
  { name: 'Valin', kuerzel: 'Val', buchstabe: 'V', klasse: 'essenziell', seitenkette: 'unpolar', rolle: 'Verzweigtkettig (BCAA); Strukturbaustein von Muskelprotein und Energiequelle im Muskel.' },
  { name: 'Arginin', kuerzel: 'Arg', buchstabe: 'R', klasse: 'bedingt', seitenkette: 'basisch', rolle: 'Vorstufe von Stickstoffmonoxid (NO, weitet Gefäße) und Teil des Harnstoffzyklus zur Ammoniak-Entgiftung.' },
  { name: 'Cystein', kuerzel: 'Cys', buchstabe: 'C', klasse: 'bedingt', seitenkette: 'polar', rolle: 'Schwefelhaltig; bildet Disulfidbrücken, die Proteine stabilisieren, und begrenzt die Bildung des Antioxidans Glutathion.' },
  { name: 'Glutamin', kuerzel: 'Gln', buchstabe: 'Q', klasse: 'bedingt', seitenkette: 'polar', rolle: 'Häufigste freie Aminosäure im Blut; transportiert Stickstoff und ist Brennstoff für Darm- und Immunzellen.' },
  { name: 'Glycin', kuerzel: 'Gly', buchstabe: 'G', klasse: 'bedingt', seitenkette: 'unpolar', rolle: 'Kleinste Aminosäure; etwa jeder dritte Baustein im Kollagen. Teil von Glutathion und Kreatin, hemmender Neurotransmitter.' },
  { name: 'Prolin', kuerzel: 'Pro', buchstabe: 'P', klasse: 'bedingt', seitenkette: 'unpolar', rolle: 'Ringförmig; gibt Kollagen zusammen mit Glycin seine Struktur.' },
  { name: 'Tyrosin', kuerzel: 'Tyr', buchstabe: 'Y', klasse: 'bedingt', seitenkette: 'aromatisch', rolle: 'Ausgangsstoff für Dopamin, Noradrenalin, Adrenalin, Schilddrüsenhormone und Melanin.' },
  { name: 'Alanin', kuerzel: 'Ala', buchstabe: 'A', klasse: 'nicht', seitenkette: 'unpolar', rolle: 'Bringt Stickstoff vom Muskel zur Leber, die daraus wieder Glukose herstellt (Glukose-Alanin-Zyklus).' },
  { name: 'Asparagin', kuerzel: 'Asn', buchstabe: 'N', klasse: 'nicht', seitenkette: 'polar', rolle: 'Ankerpunkt für Zuckerketten an Proteinen (N-Glykosylierung).' },
  { name: 'Asparaginsäure', kuerzel: 'Asp', buchstabe: 'D', klasse: 'nicht', seitenkette: 'sauer', rolle: 'Auch Aspartat; speist den Harnstoffzyklus und ist Baustein für die Synthese von DNA- und RNA-Basen.' },
  { name: 'Glutaminsäure', kuerzel: 'Glu', buchstabe: 'E', klasse: 'nicht', seitenkette: 'sauer', rolle: 'Auch Glutamat; wichtigster erregender Neurotransmitter im Gehirn und Vorstufe des hemmenden GABA.' },
  { name: 'Serin', kuerzel: 'Ser', buchstabe: 'S', klasse: 'nicht', seitenkette: 'polar', rolle: 'Baustein von Phospholipiden der Zellmembran; Vorstufe von Glycin und Cystein.' },
];
