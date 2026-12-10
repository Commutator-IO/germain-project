import type { Finding } from '../lib/types.ts';

/**
 * Candidate findings, written by `/find-novelty` and never by hand.
 *
 * Every entry is a claim about the literature, not about the manuscript. The
 * manuscript can be read; the literature can only be searched, never
 * exhausted. `literature` therefore says what was searched, by name, and
 * distinguishes what was read from what was only seen through a search
 * result — an entry that does not name what was searched fails the build
 * rather than reaching a reader.
 *
 * First harvest: NAF 4073, 12 September 2026, on claude-opus-5, the model
 * that wrote that volume's modernised reading. Only a person may set
 * `confirmed`.
 *
 * NAF 4073 re-check, 25 October 2026: pass on Opus 5.5 (claude-opus-5-5) over a
 * reading written on Opus 5; same-model rule waived by Michel on 25 October
 * 2026. READ: C. Henry, Revue philosophique 8 (1879), 619–641, archive.org OCR
 * (revuephilosophiq08pariuoft), which prints sixteen pieces of NAF 4073 as its
 * Nos. II–XVII, citing the volume through Delisle's Inventaire général t. II
 * (1878), p. 253; Œuvres de Lagrange t. XIV on fr.wikisource, pp. 286 and the
 * table of contents (Page …djvu/298 and /343). Still NOT read: Del Centina and
 * Fiocca 2018; Bucciarelli and Dworsky 1980; Delisle 1878. Web search was
 * refused in this session.
 */
export const FINDINGS: Finding[] = [
  {
    id: 'naf-4073-galois-letter-folios',
    cote: 'naf-4073',
    pages: 'views 27–29 (ff. 20r–21v)',
    kind: 'codicological',
    claim:
      "Sophie Germain's letter to Libri of 18 April 1831 — the one that reports Galois's expulsion from the École normale — occupies ff. 20r–21v of NAF 4073, which are Gallica views 27–29. The letter is much published; the literature searched here cites it by shelfmark alone, without folios and without a view.",
    basis:
      "The BnF's pencilled foliation read on the rectos: 20 at the head of view 27, 21 at view 28, and the verso 21v at view 29. The four written pages run continuously from the dateline « Paris ce 18 avril 1831 » to the signature « Sophie Germain », with no leaf of another piece between them.",
    ours:
      'The folio-to-view mapping, and only that. The text of the letter is not ours and is not claimed as unpublished: it was printed in 1879.',
    literature: [
      'Henry 1879, Revue philosophique 8, 619–641 — read 25 October 2026 (archive.org OCR). It prints the letter as No. XII, pp. 631–633, from « un manuscrit d’acquisition récente, déposé à la Bibliothèque avec les papiers de M. Libri », identified in a note as « le n° 4073 du Fonds français (Nouvelles Acquisitions) » after Delisle’s Inventaire t. II, p. 253. No folio for this or any piece of the volume.',
      'Bucciarelli and Dworsky 1980, 121–122 — reported to give the letter in English, shelfmark only. Not read here.',
      'Del Centina and Fiocca 2018, « On the Correspondence of Sophie Germain » (Springer) — searched, not read: paywalled. Its stated aim is a thorough account of the presently known correspondence, so it is the first place this claim can fail.',
      'Del Centina 2005, Historia Mathematica 32; Del Centina 2008, Archive for History of Exact Sciences 62; Del Centina and Fiocca 2012, AHES 66; Laubenbacher and Pengelley 2010, Historia Mathematica 37 — searched for a folio-level citation of NAF 4073; none surfaced.',
    ],
    status: 'candidate',
    settle:
      'Henry 1879 has been read: shelfmark only. Open Del Centina and Fiocca 2018 and look at its inventory of NAF 4073. If it cites this letter by folio, the entry becomes `matched`; if it cites the shelfmark only, the mapping stands as the first published one. Note that the Œuvres de Lagrange t. XIV cite another piece of this volume by folio (f° 22, see naf-4073-lagrange-germinal-date), so a folio citation of the Galois letter in the Lagrange or Galois literature is possible and should be looked for.',
  },
  {
    id: 'naf-4073-triangular-note',
    cote: 'naf-4073',
    pages: 'view 42 (f. 32v)',
    kind: 'codicological',
    claim:
      'NAF 4073 f. 32v — the address leaf of the unsigned letter of 13 March 1814 — carries an unattributed mathematical note in a hand that is not the letter’s, stating what in modern notation is T(n−1)² + T(n)² = T(n²). It is the only formula in the volume, and no catalogue or study searched here records that this correspondence volume contains mathematics at all.',
    basis:
      'The leaf gives the identity as ((n²−n)/2)² + ((n²+n)/2)² = (n⁴+n²)/2 together with the sentence that reads it, « le triangulaire d’un quarré est la somme des quarrés des deux Triangulaires consécutifs ». The note is in ink, written head-to-foot against the address, and must postdate the letter it covers, hence 13 March 1814.',
    ours:
      'The identification of the leaf’s (n²∓n)/2 with the triangular numbers T(n−1) and T(n), and the terminus post quem drawn from the leaf having served as a cover. The identity itself is classical and is claimed as nobody’s discovery — the finding is that this note exists here, not that its mathematics is new. The hand is not attributed: the transcription records a resemblance to the hand of the letter of 18 April 1831 and declines to conclude on fifteen words, and so does the reading.',
    literature: [
      'Del Centina and Fiocca 2018, « On the Correspondence of Sophie Germain » (doi:10.1007/978-3-319-73577-1_9) — chapter read in full on 26 November 2026 (PDF supplied by the user): NAF 4073 appears only as part of the correspondence Henry edited (§ 3) and, in the inventory, for its letters; the 1814 letter is listed, its cover and the note are not mentioned.',
      'The BnF notice for NAF 4073 as recorded in this site’s catalogue — « Lettres de Delambre, Joseph Fourier, Sophie Germain, Lagrange, Lalande et G. Libri. Provient des papiers de Libri. » — which describes the volume as letters and mentions no note and no mathematics.',
      'Del Centina 2008, AHES 62, 349–392 (doi:10.1007/s00407-007-0016-4) — read in full on 26 November 2026 (PDF supplied by the user). It works from Fr. 9114 ff. 198–207, Fr. 9115 and the Moreniana booklet (NFL cas. 11, ins. 266), and edits the 1804 claim on n = p − 1, p ≡ 7 (mod 8) in its appendix 1; NAF 4073, the 1814 letter and triangular numbers do not occur in it.',
      'Laubenbacher and Pengelley 2010, Historia Mathematica 37 — read in full on 26 November 2026: sources Fr. 9114, Fr. 9115 and the Moreniana; NAF 4073 is not used and triangular numbers do not occur.',
      'Del Centina and Fiocca 2012, « The correspondence between Sophie Germain and Carl Friedrich Gauss », AHES 66, 585–700 (doi:10.1007/s00407-012-0105-x) — searched in full text on 26 November 2026 (PDF supplied by the user): no NAF 4073, no « triangul ».',
      'Del Centina and Fiocca 2018 — now read in full, see below.',
      'Henry 1879, Revue philosophique 8, 619–641 — read 25 October 2026 (archive.org OCR). It prints the letter of 13 March 1814 in full as No. XVII, pp. 637–638, signed « D. », and comments on its writer; it says nothing of a note on the cover, and its only remark on mathematics in these papers concerns Français 9118 (p. 623). Nothing in its OCR reads « triangulaire ».',
      'G. L. Alexanderson, « About the cover: Sophie Germain and a problem in number theory », Bulletin of the AMS 49 (2012), 327–331 (doi:10.1090/S0273-0979-2012-01370-8) — read 27 October 2026, pointed out by Georg Essl on History of Science and Mathematics (hsm.stackexchange.com/a/19744). It reproduces an unsigned manuscript sold by Bernard Quaritch in the 1990s and dated by the dealer « circa 1797 », attributed to Germain, in which, after answering a problem « La Grange m’ayant proposé », the writer adds « J’ai aussi remarqué que » ((n²+n)/2)² + ((n²−n)/2)² = (n⁴+n²)/2 — the identity of this leaf, in the same notation. It does not mention NAF 4073.',
      'Searched 26 October 2026 (Google Books full text, HAL, OpenAlex, Crossref) for NAF 4073 with Germain, and for « triangulaire d’un quarré » and « triangulaires consécutifs »: no mention of the note. The catalogues describe the volume as letters only — Delisle, Catalogue des manuscrits des fonds Libri et Barrois (1888), p. 183, « Lettres adressées à Sophie Germain ou écrites par elle »; Omont, Catalogue général des manuscrits français (1899), II, p. 122. Studies that use its letters without the note: Bucciarelli and Dworsky (1980); Musielak 2020; Tamboukou, « An Award Letter Too Late to Receive », Journal of Epistolary Studies (2025, doi:10.51734/6k9mbg08, read in full); Borgato, Neuenschwander and Passeron (eds), Mathematical Correspondences and Critical Editions (2019), p. 162, which lists NAF 4073 as « edited (Henry 1879) » — seen in snippets only.',
      'Del Centina and Fiocca, « On the Correspondence of Sophie Germain », in Trends in the History of Science (Springer, 2018), pp. 147–166 (doi:10.1007/978-3-319-73577-1_9) — its appendix, an inventory of the known correspondence, is open on link.springer.com and was read on 26 October 2026. It lists « D. (?) March 13th, 1814 (NAF 4073; Henry 1879, pp. 637–638) » among the letters to Germain, with no word of the note on its cover; the word « triang » does not occur on the page. The chapter body was read later (26 November 2026, entry above).',
      'Del Centina, « Letters of Sophie Germain preserved in Florence », Historia Mathematica 32 (2005), 60–75 — read 26 October 2026 in the author’s preprint (dm.unife.it/geometria/storia/Letteregermain_en.pdf). It cites NAF 4073 only for Libri’s letter of 1825 (via Henry 1879, p. 636) and says nothing of the note. It reports that the Moreniana in Florence holds more than two hundred sheets of Germain’s papers, drafts to Lagrange among them: a place where another copy of the identity could be.',
      'A. Fiocca (University of Ferrara, co-editor of the Germain–Gauss correspondence), email to Michel Hua, 1 December 2026: she did not know the note and knows of no place where it is recorded; she finds the attribution of the hand to Germain « molto fondata », both because Germain is the letter’s addressee and by comparison of the handwriting; to her knowledge the Biblioteca Moreniana in Florence holds no other copy of the letter or of this identity.',
    ],
    status: 'confirmed',
    settle:
      'Set to confirmed by Michel on 1 December 2026, after A. Fiocca’s reply. The identity, in her notation, is already published as Germain’s from another manuscript (Alexanderson 2012, dealer’s date c. 1797), so nothing here is new on the mathematics; what is confirmed is that NAF 4073 carries a second, unrecorded copy in her hand. Still open: why she copied it again after 1814, and a formal palaeographic expertise.',
  },
  {
    id: 'naf-4073-lagrange-berlin-leaves',
    cote: 'naf-4073',
    pages: 'views 31–34 (ff. 24r–26v)',
    kind: 'codicological',
    claim:
      'The three Lagrange leaves bound at NAF 4073 ff. 24–26 are one letter, bound in reverse order: it begins « Monsieur » on f. 26, runs on at f. 25 and ends on f. 24 with the signature and the date, « à Berlin ce 11 Juillet 1778 ». It is written to a correspondent at Turin, not to Sophie Germain.',
    basis:
      'Collated on 28 September 2026 with Œuvres de Lagrange t. XIV, which prints the three leaves as one letter in the order 26, 25, 24, headed « Lagrange à …, Berlin, 11 juillet 1778 », from this manuscript. The text runs on across the leaves: f. 26v ends « … qui va se jouer dans nos quartiers », f. 25r opens on Denina; f. 25v ends on the medal of the Empress, f. 24r opens « Voici deux lettres ». The day was re-read « 11 » on the view by a human (Michel Hua). The last figure of the year has the shape of a 6 under the show-through of the verso; the war news — « on assure que le Roi est entré en Boheme », Frederick II in July 1778 — leaves only 1778.',
    ours:
      'Nothing new. This entry first claimed three distinct letters of 1776–1778, dated from a misread « 10 Juillet 1776 » and from the leaves lacking a salutation or a signature; the collation refutes it. It is kept, corrected, so that the error is on record: the reverse binding is what made the leaves look like three incomplete letters.',
    literature: [
      'Œuvres de Lagrange, t. XIV, « Lagrange à …, Berlin, 11 juillet 1778 », read on fr.wikisource, Page:Joseph Louis de Lagrange - Œuvres, Tome 14.djvu/285–288 (proofread). Its note cites « Ms. fr. Acquisitions nouvelles, n° 4073 ».',
      'Charles Henry, Revue philosophique 8 (1879), pp. 633–635, No. XIV — read 25 October 2026 (archive.org OCR). He prints the letter whole, in the right order, with the note « Les trois feuillets de cette lettre sont intervertis dans le manuscrit », so the reverse binding was recorded in 1879. He says only that the correspondent lived at Turin. The OCR gives the date as « Berlin ce 11 Juillet 1758 » with the note « Lisez 1768 ou 1778 ».',
    ],
    status: 'matched',
    settle:
      'Settled against the Œuvres. What remains open is only the addressee, whom the edition leaves as « … »: Saluzzo, who handled Lagrange’s affairs and his father at Turin, is the candidate the contents suggest and is not asserted here.',
  },
  {
    id: 'naf-4073-lagrange-germinal-date',
    cote: 'naf-4073',
    pages: 'view 29 (f. 22r)',
    kind: 'historical',
    claim:
      'Lagrange’s undated note to Germain, « Paris ce 17 germinal (mercredi) », can only be 6 April 1796 or 7 April 1802: across the fourteen years of the Republican calendar, 17 germinal fell on a Wednesday in the year IV and in the year X and in no other.',
    basis:
      'The dated source is the leaf itself, which carries the Republican day and the weekday in Lagrange’s own hand — « Paris ce 17 germinal (mercredi) », with « le 19 et le 20. (vendredi, et samedi) » following. No inference from ink or content enters the dating.',
    ours:
      'The calendar computation, run over years I to XIV on the usual concordance. Also a correction: the transcription treats the agreement of « 19 = vendredi, 20 = samedi » with « 17 (mercredi) » as corroborating the numeral 17, but that agreement holds automatically for any Wednesday-17 and corroborates nothing about which numeral was written. The whole dating rests on two readings — the numeral, which the transcription flags as a barred figure, and the word « mercredi ».',
    literature: [
      'Del Centina and Fiocca 2018, « On the Correspondence of Sophie Germain » — searched, not read: paywalled. A thorough account of her correspondence is where a date for this note would already stand.',
      'Searched, nothing surfaced: web search for a dated Lagrange note to Germain of 17 germinal, and for this note in the literature on their acquaintance.',
      'Henry 1879, Revue philosophique 8, p. 633, No. XIII — read 25 October 2026 (archive.org OCR): prints « Paris ce 17 germinal (mercredi) » and « le 19 et le 20 (vendredi, et samedi) », undated, without comment.',
      'Œuvres de Lagrange t. XIV, p. 286 — read on fr.wikisource (Page …djvu/298, proofread): « Lagrange à Mademoiselle Sophie Germain », « Paris, ce 17 germinal (mercredi) », with the note « l’original existe à la Bibliothèque nationale (Mss. fr. Acquisitions nouvelles, n° 4073, f° 22) », after Henry. The table (Page …djvu/343) heads it « Paris, 17 germinal », with no year. The edition prints it between a letter of 10 germinal an III (30 March 1795) and one of September 1796; that placement is the editors’ and gives no date.',
    ],
    status: 'candidate',
    settle:
      'Both printings read 17 and « mercredi » and leave the note undated, so the computation is not in the literature read. One look at the view decides the numeral and the word; if both hold, the two candidate days are arithmetic, and only an external fact — where Lagrange was in April 1796 and April 1802 — can choose between them. The Œuvres’ placement before September 1796 is consistent with the first and decides nothing. Check Del Centina and Fiocca 2018 for a date already given.',
  },
  {
    id: 'naf-4073-correspondents-beyond-notice',
    cote: 'naf-4073',
    pages: 'views 6, 40–42 (f. 1r; the 1814 letter, ending f. 32)',
    kind: 'codicological',
    claim:
      'NAF 4073 holds letters from two correspondents its BnF notice does not name: A. Choron, writing 29 January 1818 (f. 1r), and an unidentified writer whose letter of 13 March 1814 closes the volume (views 40–42).',
    basis:
      'The notice reads « Lettres de Delambre, Joseph Fourier, Sophie Germain, Lagrange, Lalande et G. Libri. Provient des papiers de Libri. » The Choron letter is signed and dated on f. 1r. The letter of 13 March 1814 runs across views 40 to 41, is dated at its end and is signed with a paraph in which no letter can be read; its address leaf is f. 32v. Its earlier leaf carries no legible pencilled folio and the transcription gives it none, so this entry cites the letter by view and not by a folio it cannot read.',
    ours: null,
    literature: [
      'The BnF notice for NAF 4073, as recorded in this site’s catalogue.',
      'Del Centina and Fiocca 2018 — searched, not read: paywalled; a thorough account of the known correspondence would list both if they are known.',
      'Not searched: the Europeana Transcribe volunteer transcription of this volume.',
      'MATCHED, 25 October 2026 — Henry 1879, Revue philosophique 8, read (archive.org OCR). He prints both letters from this volume: Choron’s of 29 January 1818 as No. IV (p. 628, identifying him as « le musicographe célèbre, né en 1772, mort en 1834 », and drawing from it his search of Choron’s papers, p. 638), and the letter of 13 March 1814 as No. XVII (pp. 637–638), signed « D. », whose writer he takes for « un homme d’affaires, ami de la famille ».',
    ],
    status: 'matched',
    settle:
      'Settled: both correspondents were printed by Henry in 1879; the BnF notice simply does not list them. Henry reads the paraph as « D. »; the transcription reads no letter in it. That difference is for a person to check on view 41, and identifying the 1814 writer is a separate question.',
  },
  {
    id: 'latin-11195-burattini-flight-treatise',
    cote: 'latin-11195',
    pages: 'views 26\u201337 (title leaf 26 R; drawings 32 R and 37 R; treatise 33 R\u201337 L)',
    kind: 'codicological',
    claim:
      "The Italian treatise on views 33 R\u201337 L is Tito Livio Burattini's on flight \u2014 \u00ab Il volare non \u00e8 impossibile come fin hora vniuersalmente \u00e8 stato creduto \u00bb \u2014 and the two drawings on views 32 R and 37 R are the two known sketches of his Dragone Volante. This is NOT new: Clive Hart cited this very manuscript in 1979, by shelfmark and folios. The entry is kept, matched, because the identification had to be made again from the leaves to read them, and because Hart's folios settle a question the transcriptions could not.",
    basis:
      "Hart 1979, reference 4, cites \u00ab Paris, Biblioth\u00e8que nationale, MS Latin 11195, ff. 50r\u201361r, Polish-Italian-French, 1647 \u00bb. The transcription of batch 2, which had no access to Hart, read the ink number \u00ab 50 \u00bb at the head of view 26 R and \u00ab 61 \u00bb at the head of view 37 R \u2014 the two ends of Hart's range. On the leaves themselves: the treatise's incipit stands as its running title, its closing passage matches the one Hart's account quotes phrase for phrase (two men, \u00ab vno de' qualj basta che lauorj e l'altro pu\u00f2 riposar \u00bb, travel by night \u00ab con l'aiuto della bussola \u00bb, food and drink for some days, and a broken wing meaning \u00ab cadere giu pianamente \u00bb), and the French legend on view 32 L letters the machine as that account describes it: A and C the forward wings, B B B B the four that only sustain, D the tail, E a \u00ab couuerture mobile \u00bb that opens circularly to break a fall.",
    ours:
      "Nothing of the identification, which Hart made first. What is this edition's is the reading of the Italian text and of the French legend, and the concordance of Hart's folios to Gallica's views \u2014 see latin-11195-flight-dossier-folios. Hart dates the manuscript 1647 and calls it Polish-Italian-French; no leaf of the volume carries a date, this edition infers none, and it does not adopt Hart's.",
    literature: [
      "Clive Hart, \u00ab Burattini's flying dragon \u00bb, The Aeronautical Journal 83 (July 1979), DOI 10.1017/S0001924000031754 \u2014 the extract and reference list read on Cambridge Core, 19 September 2026; the body of the article is paywalled and was not read. Reference 4 gives the shelfmark and folios quoted above. This is the source that refutes the claim of novelty first written here.",
      'Clive Hart, The Prehistory of Flight, University of California Press, 1985, 135\u2013145 \u2014 not read; the same author\u2019s later treatment, which presumably repeats the citation.',
      "Treccani, Dizionario Biografico degli Italiani, \u00ab Tito Livio Burattini \u00bb \u2014 read: it reports the machine through a letter of Des Noyers to Mersenne of 29 February 1648 and a fragment communicated by Th\u00e9venot to Huygens in 1661, and names no manuscript. Its silence is not the literature's silence, as Hart shows.",
      "BnF Archives et manuscrits \u2014 searched for \u00ab Burattini \u00bb: \u00ab Aucun r\u00e9sultat \u00bb. The notice for Latin 11195 describes no contents. So the treatise is recorded in the aeronautical literature and not in the library's own catalogue, which is a gap in the catalogue and not a discovery.",
      'Huygens, \u0152uvres compl\u00e8tes, tome 3 (1660) \u2014 full text searched for Burattini: he appears only as a maker of telescopes in Poland, not for the flight treatise.',
    ],
    status: 'matched',
    settle:
      "Settled on 19 September 2026 against Hart 1979. One word is still worth re-reading on the leaf: the transcription gives \\uncertain{rastello} at view 36, in \u00ab l'altro pu\u00f2 riposar in modo come fosse in vn \u2026 \u00bb, where the published translation reads \u00ab as is done on board a ship \u00bb. That points to vascello, and the leaf \u2014 not the translation \u2014 must settle it; the transcription has not been altered.",
  },
  {
    id: 'latin-11195-flight-dossier-folios',
    cote: 'latin-11195',
    pages: 'views 24\u201338 (ff. 38, 50\u201362)',
    kind: 'codicological',
    claim:
      "In the flight dossier of Latin 11195 the ink number at the top right of each right-hand page is the library's foliation, and folio = view + 24: Hart's ff. 50r\u201361r are Gallica views 26 R\u201337 R, and view 38 is f. 62. Neither transcription would say this from the leaves alone, and no source searched gives the concordance, Hart citing folios for a manuscript that had not been digitised.",
    basis:
      "Two independent series meet. The transcription read, on the leaves and without knowledge of Hart, one ink figure per leaf at the top right of the right-hand page: 38 at views 24 and 25 (the same leaf exposed twice), then 50 to 62 on views 26 to 38, with no gap, ringed with an oval stroke from view 33 on. Hart 1979, reference 4, cites the treatise as ff. 50r\u201361r. The two ends coincide exactly \u2014 f. 50 at view 26 R, f. 61 at view 37 R \u2014 which is what identifies the series as the library's count rather than another hand's. The modern slip laid on view 25 reads \u00ab folios blancs 38 \u00e0 49 \u00bb and accounts for the jump: those eleven leaves were not filmed. 62 at the last view sits under the BnF's count of 64 ff.",
    ours:
      "The concordance itself, and only for views 24 to 38. It is NOT extended backwards: on views 2 to 23 the ink numbers are the writer's own pagination, 1 to 37, one per page and not one per leaf, and how the library foliated that part is not established here. No \\folio{} has been written into either transcription on the strength of this; the entry records the concordance, and changing the files is a separate decision.",
    literature: [
      "Clive Hart, \u00ab Burattini's flying dragon \u00bb, The Aeronautical Journal 83 (1979), reference 4 \u2014 read on Cambridge Core: \u00ab Paris, Biblioth\u00e8que nationale, MS Latin 11195, ff. 50r\u201361r \u00bb. Hart gives folios and, writing in 1979, no views.",
      'BnF Archives et manuscrits, notice for Latin 11195 \u2014 read: 64 ff., no foliation described, no contents.',
      'Not searched: whether any later study of Burattini prints a fuller foliation of the dossier, which would extend the concordance to the leaves this entry leaves out.',
    ],
    status: 'candidate',
    settle:
      'Read the pencil or ink foliation on the rectos of views 2 to 23 against the writer\u2019s pagination, and see whether a library series runs there too. That would give the whole volume a view-to-folio table and let pieces.json record both dossiers, not only the flight one.',
  },
  {
    id: 'latin-11195-recognitione-aequationum',
    cote: 'latin-11195',
    pages: 'views 2–23 (title leaf 2 R; text 3 R–23 R)',
    kind: 'codicological',
    claim:
      'Views 2 R–23 R of BnF Latin 11195 carry a complete anonymous Latin treatise headed « De Recognitione Æquationum », in Viète-school species notation, running to eighty-seven propositions in ten chapters on quadratics, cubics and quarto-quadratics, and citing Roberval by name for three lemmas. No description of this text was found in the BnF catalogue, which gives no contents for the volume, nor in any study searched here.',
    basis:
      "The title stands alone on view 2 R and the text runs continuously from view 3 R, paginated 1 to 37 by the writer, to a self-declared end in the middle of view 23 R on « de iis plura non dicemus ». Three lemmas of maximum are credited to « D. Rob. » on views 9 R and 10 R, and a marginal note in French — the only French in the treatise — sends the reader to « son traité de mechanique des plans inclinez », which answers to Roberval's Traité de mécanique des poids soutenus par des puissances sur des plans inclinés à l'horizontale, printed 1636. A second, finer hand annotates the margins throughout, copying each canonical form beside its proposition and numbering its own remarks 1 to 37.",
    ours:
      "The reading of the treatise and the identification of the work the marginal note points to. The treatise is attributed to nobody: it is anonymous on the leaf, and the two mentions of « D. Rob. » are citations of borrowed lemmas, which is evidence its author had read Roberval and not that Roberval wrote it. No date is claimed. The catalogue groups the volume under Roberval; the leaves do not.",
    literature: [
      'BnF Archives et manuscrits, notice for Latin 11195 and for the group Latin 11195–11197 — read. The title « Mélanges de physique et de mathématiques, comprenant des opuscules et des lettres de P. de Roberval, Huggens, Torricelli, Firmat et Fr. Herman Flayder » belongs to the three-volume group, not to this volume; the record for Latin 11195 adds only the old shelfmarks, 64 ff. and 230 × 170 mm. No contents are described, and no treatise on equations is named.',
      'Searched for a manuscript « De recognitione aequationum » connected with Roberval or the BnF; what surfaced was Viète\'s printed De aequationum recognitione et emendatione tractatus duo (1615, ed. Anderson), a different object, and a single library record listing a « De Recognitione aequationum » under Roberval\'s name which could not be opened from here.',
      'Not searched, and the first place this can fail: the Roberval literature proper — the Académie\'s Divers ouvrages de mathématiques et de physique (1693), which printed his remains, and any modern inventory of the Roberval manuscripts.',
    ],
    status: 'candidate',
    settle:
      "Check the contents of the 1693 Divers ouvrages and any inventory of Roberval's papers for a treatise on the recognition of equations, and open the library record that lists one under his name. Identifying the treatise is the prior question; until it is identified, nothing here says whose it is.",
  },
  {
    id: 'latin-11195-limitationes-are-discriminants',
    cote: 'latin-11195',
    pages: 'views 5, 9–11, 21–23',
    kind: 'mathematical',
    claim:
      'Every « limitatio » the treatise of views 2–23 derives — the inequality outside which it says the sides become fictitious — is, in modern terms, the condition that the corresponding discriminant be non-negative, and it is reached not by an algebraic invariant but by solving a maximum problem with three lemmas credited to Roberval. Its rule for the double root of a cubic is identically the root of the linear remainder in the Euclidean algorithm on P and P′.',
    basis:
      "For the quadratic the leaf gives « z pl. non debet esse maius quadrante quadrati x » (view 5 L), that is x² − 4z ≥ 0. For the reduced cubic A³ − zA + T the first lemma of view 10 L maximises zA − A³, giving T ≤ (2z/3)√(z/3), which squared is 27T² ≤ 4z³ — the discriminant condition. The double-root rule of view 9 R, written by the leaf as a compound fraction, is identically (xz − 9T)/2(x² − 3z), which is where 2(x² − 3z)A − (xz − 9T), the last remainder of the algorithm on A³ − xA² + zA − T and its derivative, vanishes. The treatise states the generality itself: the equal side « se découvrira par le même artifice » at every degree, with more equations to set up.",
    ours:
      "The translation into discriminants and into gcd(P, P′), the verification of the double-root formula on the roots 2, 2, 5 and 3, 3, 1, and the remark that the bound is attained exactly at the double root — which the leaf does not say, though its two statements imply it. The leaf has neither the derivative nor the algorithm: it obtains its two starting equations by writing the condition B = C into the symmetric functions. Where the leaf is wrong the modernised reading says so rather than crediting it: its bound on T for A³ − xA² + T is a third of the cube of x where the true bound its own argument gives is x³/27, and the « possible if » of the same chapter states a necessary condition as a sufficient one.",
    literature: [
      'None that can be searched yet. The claim is about what the literature on this treatise records, and no study of the treatise was found — see latin-11195-recognitione-aequationum, on which this entry depends entirely. The mathematics itself is classical and is claimed as nobody\'s discovery: what would be new is that this text reaches it this way, and that cannot be asserted while the text is unidentified.',
      'Not searched: the literature on Viète\'s school and on seventeenth-century theories of equations — Anderson, Vaulezard, Ghetaldi, Beaugrand — where this manner of deriving limitations from maximum problems may well be described already.',
    ],
    status: 'unsearched',
    settle:
      'Identify the treatise first. Until it has a name or a known circle, there is no body of literature against which to ask whether this reading of its limitations is new.',
  },
  {
    id: 'latin-11195-collective-title-no-letters',
    cote: 'latin-11195',
    pages: 'views 1\u201338, whole',
    kind: 'codicological',
    claim:
      "BnF Latin 11195 contains no letters, by Roberval, Huygens, Torricelli, Fermat or anyone else, and no opusculum of Flayder \u2014 only a hand-copied page of his printed title. The title that promises them is the collective title of the three-volume group Latin 11195\u201311197, and at least one of the letters is demonstrably in the second volume, not this one: Adam and Tannery cite Roberval's reply to Torricelli of 1 January 1646 as Biblioth\u00e8que nationale, lat. 11196, f. 1. The BnF describes the contents of none of the three.",
    basis:
      'All thirty-eight views were transcribed. They hold two dossiers and nothing else: the Latin treatise on equations (views 2 R\u201323 R) and the flight dossier (views 26 R\u201337 R), separated by blank leaves and sharing no hand, no ink and no cross-reference. Nine views are wholly blank. Of Flayder there is the title page of his De arte volandi (T\u00fcbingen, Werlin, 1627) copied by hand on view 27 R, and no text of his. The BnF record gives the title at the level of Latin 11195\u201311197 \u2014 \u00ab 3 volumes. Reliure basane. Manuscrit en latin \u00bb \u2014 and for each volume only old shelfmarks and a leaf count: Suppl\u00e9ment latin 218/1 (64 ff.), 218/2 (55 ff. + 7bis, with ff. 7bis, 8, 12, 13, 24\u201328, 42\u201345 blank, r\u00e9col\u00e9 2 November 1888), 218/3 (40 ff.). The group was acquired by 10 March 1756, entered in the register as \u00ab Trois volumes en veau consernant les math\u00e9matiques Torricelli, Robertval, Carcavi, de Fermat etc. \u00bb',
    ours:
      "The reading of the leaves, and the collation of the three BnF records against it. Nothing is claimed about what else Latin 11196 and 11197 hold: neither is digitised \u2014 their notices carry no \u00ab Documents de substitution \u00bb section, where Latin 11195's names both a microfilm and a digitisation \u2014 so neither could be read here, and this edition does not read manuscripts it has not seen. The group's language field, \u00ab Manuscrit en latin \u00bb, is also incomplete for this volume, which carries a whole treatise in Italian and a legend in French.",
    literature: [
      'BnF Archives et manuscrits, records for Latin 11195, Latin 11196, Latin 11197 and the group Latin 11195\u201311197 \u2014 all four read, 19 September 2026. None describes contents. Only Latin 11195 is digitised.',
      "Adam and Tannery, \u0152uvres de Descartes, tome IV, 571, note \u2014 read via Wikisource: \u00ab Roberval ne r\u00e9pondit pas \u00e0 Torricelli avant le 1er janvier 1646. C'est dans cette lettre (Bibl. Nat., lat. 11196, f. 1), \u00e9dit\u00e9e seulement en partie, qu'il commen\u00e7a \u00e0 soulever contre le savant italien ses r\u00e9clamations de priorit\u00e9 au sujet des propri\u00e9t\u00e9s de la cyclo\u00efde. \u00bb This is the evidence that the group title is distributed across the volumes.",
      "Jean Itard, \u00ab La lettre de Torricelli \u00e0 Roberval d'octobre 1643 \u00bb, Revue d'histoire des sciences 28 (1975), 113\u2013124 \u2014 read on Pers\u00e9e: it prints the letter from Mersenne's Correspondance, tome XII, 328\u2013333, and names no manuscript.",
      "Mersenne's Correspondance ed. de Waard \u2014 sought and NOT read: of the seventeen volumes only tome 1 (1933) and tome 5 (1959) are on the Internet Archive, and tome 1 is access-restricted. The volumes that carry the relevant letters \u2014 tome 12 for October 1643, tomes 14\u201315 for 1646\u201347 \u2014 are not digitised anywhere reachable from here. Tome 5, which is searchable, contains no occurrence of \u00ab 11197 \u00bb or \u00ab Suppl. latin \u00bb, but it covers 1635\u201336 and cannot bear on the question. De Waard's citation style there is \u00ab Paris, Bibl. nat., fonds frs. nouv. acquis., 6205, fol. 238 recto \u00bb.",
      "Early Modern Letters Online, the Mersenne catalogue (built on de Waard) \u2014 searched by its Shelfmark field, 19 September 2026: \u00ab 11196 \u00bb and \u00ab 11197 \u00bb each return one letter of the Hartlib Papers at Sheffield and nothing at the BnF. EMLO does carry BnF shelfmarks for Mersenne where de Waard gave them (nouv. acq. 6204, 6205), so the silence is some evidence \u2014 but weak: its Roberval and Fermat letters are entered from printed editions with no manuscript at all, so an absent shelfmark there does not mean an absent shelfmark in de Waard.",
    ],
    status: 'candidate',
    settle:
      'Open de Waard\u2019s Correspondance du P. Marin Mersenne, tome 12 (for the Torricelli letter of October 1643) and tomes 14\u201315 (for 1646\u201347), in a library: they are not online, and that is why this is still open. Failing that, read Latin 11196 and 11197 in the reading room. Either would give the contents of the two undigitised volumes and show whether Flayder\u2019s opusculum and the Huygens letters of the group title are there. What is already settled is that they are not in Latin 11195, and that at least one of the letters is in Latin 11196.',
  },
  // NAF 5176 — /find-novelty, 22 September 2026, on claude-opus-5-5, the model
  // that wrote transcripts/naf-5176/naf-5176.modern.tex. To be merged into
  // FINDINGS in src/content/findings.ts by the coordinator. Search conditions
  // for every entry below: the web_search tool returned HTTP 403 for the whole
  // session, and Google, DuckDuckGo and Bing were unusable (consent wall,
  // CAPTCHA, irrelevant results), so nothing here rests on a general web
  // search. What was read was fetched directly: the BnF notice, Delisle 1888 and
  // the Œuvres de Fermat and of Descartes on archive.org, Huygens's Œuvres
  // complètes on DBNL, and Persée's search page (titles only; its PDFs sit
  // behind a bot check that was not bypassed).
  {
    id: 'naf-5176-partis-huygens-sequence',
    cote: 'naf-5176',
    pages: 'views 40–42 (hand C); the modern note at view 6',
    kind: 'codicological',
    claim:
      "The French text on the division of stakes and on dice at views 40–42 of NAF 5176 follows, in order and largely in its numbers, propositions I–XII of Huygens's De ratiociniis in ludo aleae (1657), down to the unanswered question of proposition XII. It is nevertheless not a literal translation. None of the published sources read here records the text as a French version of Huygens: Delisle 1888 describes it only as « Calcul des probabilités », and the Œuvres complètes of Huygens name no French manuscript. The only identification found is an unsigned note of 21 May 1962 pasted in the volume.",
    basis:
      "On the leaves: the rule « hasard égal de 10 ou 12 vaut 11 », proved by a fair game in which the winner gives the loser the smaller sum (Huygens prop. I's proof); the p-and-q rule proved by a game among p + q players each staking the value (prop. III); the shares 3/4, 7/8, 11/16, 13/16, 15/16 (props. IV–VII) and the remark that 2 games to win against 4 is better than 1 against 2, by 1/16 (Huygens's comment after prop. VII); three players, 4/9, 4/9, 1/9 (as 12/27, 12/27, 3/27) and 17/27, 5/27, 5/27 for A lacking one game and B, C two (props. VIII–IX); the tables of the throws of two and three dice; 11/36, 91/216, 671/1296, 4651/7776, 31031/46656 with the same verbal approximations (« un peu moins que 3 contre 4 », « un peu moins que 3 contre 2 », « un peu moins que 2 contre 1 ») as prop. X; 71/1296, 3781/46656, 178991/1679616 and the 24-throw disadvantage and 25-throw advantage of prop. XI; the question « avec combien de dés entreprendre de faire du premier coup deux six », prop. XII, left without answer. Against a literal translation: the text reckons in écus, says « je » and « quidam », gives the value of each game in sixteenths and thirty-seconds (3/16, 3/16, 2/16; 5/32, 5/32, 4/32, 2/32), which Huygens does not, and carries the one-die series to seven throws where Huygens stops at six. The note at view 6 (transcription batch 1, header) reads: the text corresponds to Huygens's « de ratiociniis in ludo aleae », probably a French translation earlier than the version given to Van Schooten, « Date possible : 1656 », « Copiste et traducteur possible : Des Billettes ».",
    ours:
      "The proposition-by-proposition collation against the French translation printed in Huygens, Œuvres complètes XIV, and the observation that the text is an adaptation rather than a translation. The attribution to Huygens as source is the 1962 note's, not ours; the date and the copyist are the note's suggestions and are not adopted. One constraint follows from a dated source, but only conditionally: Œuvres XIV, Avertissement pp. 5–8, says the manuscript Huygens sent Van Schooten on 20 April 1656 probably lacked prop. IX, which he wrote after Carcavy's reply of early October 1656. If the leaves depend on Huygens at all, they depend on the text as it stood after October 1656. That dependence is itself an inference from the collation, not a fact on the leaf. Nothing on the leaves names Huygens, Pascal, Fermat, de Méré or Des Billettes.",
    literature: [
      "Delisle, Catalogue des manuscrits des fonds Libri et Barrois (1888), p. 167, no. CXXIII « Nouv. acq. franc. 5176 (Libri, 1848) » — read (archive.org full text). It describes « Huit feuillets réunis par Libri sous le titre de « Pascal, autographes et copies ». — Calcul des probabilités. « Règles auxquelles se peuvent rapporter les paris » » and the incipits of the pieces of hand D. It does not mention Huygens.",
      "BnF Archives et manuscrits, notice NAF 5176 (ark:/12148/cc408093) — read. Two sub-units, « Fol. 1 · Notes du Père Mersenne, se rapportant principalement à la théorie de la lumière » and « Fol. 31 · Notes réunies par Libri sous le titre de « Pascal, autographes et copies » ». Only bibliography: Delisle p. 167. No mention of Huygens.",
      "Huygens, Œuvres complètes XIV (1920), « Van rekeningh in spelen van geluck / Du calcul dans les jeux de hasard », Avertissement and text — read on DBNL (huyg003oeuv14_01_0001 to _0005, _0063, _0066), and searched for Billettes, 5176, Libri, Mersenne and « traduction française ». The only French translations mentioned are modern (Gallas 1898, and the edition's own). No manuscript French version is recorded.",
      "Persée, search « Des Billettes Huygens » — result titles only. Among them are R. Taton, « Tableau chronologique sommaire de la vie et des travaux scientifiques de Pascal », Revue d'histoire des sciences 15 (1962), and a review (Annales ESC 18, 1963) of P. Costabel, Leibniz et la dynamique (1960), which says Costabel identified Des Billettes's hand in copies kept at the Académie des sciences. Neither is read on the question: the 1962 article's text is behind Persée's bot check.",
      "Not searched, and the first places this can fail: J. Mesnard's edition of Pascal, Œuvres complètes (Desclée de Brouwer, from 1964), whose apparatus on the « règle des partis » is the likeliest printed place for the 1962 note's identification; E. Coumet's work on the partis; de Waard's Correspondance du P. Marin Mersenne for 1656 (not digitised).",
    ],
    status: 'candidate',
    settle:
      "Read Mesnard's apparatus on the problème des partis and on NAF 5176. If it prints or describes this text as a French Huygens, the entry becomes matched. Independently, identify the 1962 annotator, and compare hand C with the Des Billettes hand Costabel established from the Académie copies.",
  },
  {
    id: 'naf-5176-fermat-material-libri-1848',
    cote: 'naf-5176',
    pages: 'views 31–32 (hand A)',
    kind: 'codicological',
    claim:
      "NAF 5176 holds, at views 31–32, a French text of the tangent method by « adæqualité » and a note citing « M. Fermat dans sa derniere let. de Juillet 1638 ». Tannery and Henry, who went through Libri's portfolio no. 1848 in 1888 before it was split, say they found in it only one folder of Fermat pieces, now in NAL 2339. The ellipse-tangent text of view 31 was not found in Œuvres de Fermat I–II by the searches made here.",
    basis:
      "View 31: tangent to an ellipse by adequality in species notation (B in G, Aq, « bis »), yielding A = 2BG/(B − G), compared with Apollonius's construction. It closes: « Je pourrois adiouster plusieurs autres exemples tant du 1er que du 2 cas de ma methode … comme de l'invention des centres de gravité, dont j'ay envoyé les exemples à M. Roberval », then announces a « question à soudre » not written there. View 32: the note with « Juillet 1638 », the substitution (BA − BE)/A for x and D − E for y « sans rencontrer jamais une seule asymmetrie », a curve of degree ten, the charge against « M. de Cartes » that his method « s'embarrasse dans les asymmetries » (« page 344. l. 3. »), and four Latin questions (six semicircles; maximum or minimum; the surface of a scalene cone; right triangles in numbers with square area, or proof of impossibility). Tannery–Henry, Œuvres de Fermat I, Avertissement pp. xxi–xxii and n. 2: « on n'a retrouvé, sous le n° 1848 de Libri, qu'une seule chemise de pièces provenant de Fermat ». The pieces of no. 1848 are now in NAL 2339, 2340, 2341 and two NAF numbers, and « celles relatives à Fermat se trouvent dans le premier de ces cinq manuscrits ». The two NAF numbers are OCR'd « 517o, Sl'fi » and « ,jl7.'i, Si7f> » in the two archive.org scans, most likely 5175 and 5176; that reading needs checking on the page. Their piece XXXI (June 1638, Œuvres II, 154–162), known only through Arbogast's transcriptions of « une copie de Mersenne, aujourd'hui perdue », shares the vocabulary of view 32: (BA − BE)/A for x, D − E for y, asymmetries, a page of Descartes's Géométrie, an equation of high degree in x and y. It is not the same text: it cites page 342, its curve is of lower degree, and it closes on the centre of gravity of the parabolic conoid.",
    ours:
      "The collation, and nothing more. Whose text view 31 is, and whose note view 32 is, is not claimed. Hand A is Mersenne's only by inference (view 16), the name « Fermat » at view 32 is a doubtful reading, and the same page speaks of « ma methode » and « la ligne que j'appelle B ». Whether Tannery–Henry saw these leaves and judged them not to be Fermat's, or did not see them, cannot be told from their note.",
    literature: [
      "Tannery and Henry, Œuvres de Fermat I (1891), Avertissement pp. xxi–xxii and n. 2 — read (archive.org, two OCR copies).",
      "Œuvres de Fermat II (1894), pièce XXXI « Méthode de maximis et minimis expliquée et envoyée par M. Fermat à M. Descartes », pp. 154–162, and the letter of Descartes of 27 July 1638, p. 163 — read. Œuvres I–II were also searched by keyword for the closing sentences of view 31 (« second cas », « envoyé les exemples », « à soudre », « Pour l'ellipse ») and for the Latin questions (« scaleni », « semicirculi », « area … quadrato »): nothing matching surfaced. The OCR is poor, so this is weak evidence.",
      "Adam and Tannery, Œuvres de Descartes II — searched by keyword (archive.org OCR) for 5176 and for the four questions: nothing.",
      "Not searched: Œuvres de Fermat III–IV and the 1922 Supplément; Ch. Henry, Recherches sur les manuscrits de Pierre de Fermat (1880); de Waard's Mersenne correspondence for June–August 1638 (tome VII–VIII), where a copy of this kind would most likely be recorded.",
    ],
    status: 'candidate',
    settle:
      "Look up NAF 5176 in the index of manuscripts of de Waard's Correspondance du P. Marin Mersenne (tomes VII–VIII) and in the Fermat Supplément of 1922. Separately, read Tannery–Henry's note 2, p. xxii, on paper to fix its two NAF numbers.",
  },
  {
    id: 'naf-5176-frenicle-ellipses',
    cote: 'naf-5176',
    pages: 'views 12 R–13 (hand B)',
    kind: 'codicological',
    claim:
      "Hand B's problems 1–8 at views 12 R–13 of NAF 5176 work the question of rational ellipses on a common major axis that Frenicle put to Descartes in 1638–1639 and that Fermat answered in his letter of 25 December 1640. They use Fermat's condition and his very example triangle 29, 21, 20. Neither Adam–Tannery nor the Œuvres de Fermat, as searched here, cite this manuscript for the question.",
    basis:
      "The leaves ask for a major axis serving any number of ellipses whose axes and focal distance are integers, and, in problems 5–6, whose focal distance exceeds the minor axis and whose other lines (FO, OB) are rational. They take the major axis as a square, or twice a square, of a hypotenuse so that the perpendicular on the focus is an integer: 578 = 2·17², PH = 64. Problem 7 asks for triangles in which the hypotenuse times the least side exceeds the square of the other side, and takes « AC est 29. KI. 21. et BD. 20 ». Fermat, Œuvres II, p. 216 (letter XLV, 25 December 1640): the question reduces to a number that is hypotenuse to 12 triangles, each such that « la dite hypoténuse ait plus grande proportion au plus grand des deux autres côtés que le dit plus grand au moindre … comme, par exemple, 29, 21, 20 », whose square is the half-axis, « il le faut quarrer, afin que la perpendiculaire sur le foyer soit un nombre entier ». The editors' note there gives Frenicle's conditions: a − c, the minor axis, and the excess over the focal distance of the distance from a focus to the end of the ordinate through the other. Descartes's solution, AT II, 472–473 (9 January 1639), uses other numbers (422500, 42250, 8450, 253500).",
    ours:
      "The identification of the problem and the recomputation: every triple and every line on views 12–13 was checked and is right, save a « 6 ellipses » for 8 and an unexplained « 15 et 28 ». The date is the letters', not the leaves'. The leaves are undated and anonymous, and nothing here says whose working they are or when it was done. A word read « Carles » at view 13 (« … de Carles ») may be a proper name. « Cartes » is a possible reading that only the image can settle, and it is not adopted.",
    literature: [
      "Œuvres de Fermat II (1894), letter XLV of 25 December 1640, pp. 215–217 and n. 1 — read (archive.org).",
      "Adam and Tannery, Œuvres de Descartes II, letter CLIII of 9 January 1639, pp. 472–473, and the editors' éclaircissement pp. 478–479 — read (archive.org). The OCR of the whole volume was searched for 5176: nothing.",
      "Not searched: de Waard's Mersenne correspondence for 1639–1640, where Frenicle's question and any Paris working of it would be recorded; the Frenicle literature.",
    ],
    status: 'candidate',
    settle:
      "Check de Waard's Correspondance du P. Marin Mersenne (tomes VIII–X) for the Frenicle ellipse question and its manuscript witnesses. If NAF 5176 ff. 3–4 are cited there, the entry becomes matched.",
  },
  {
    id: 'naf-5176-foliation-series',
    cote: 'naf-5176',
    pages: 'views 9–51 (the ink series 1–42); view 39 = « Fol. 31 »',
    kind: 'codicological',
    claim:
      "The continuous ink series 1–42 that the three transcriptions read on NAF 5176, and decline to write as foliation because it is penned, is the foliation the BnF catalogue uses. The notice's sub-unit « Fol. 31 », Libri's « Pascal, autographes et copies », falls at view 39, the separator leaf numbered 31 in that series. Delisle's « huit feuillets » for that part are the eight written leaves 32–34 and 38–42 of the series.",
    basis:
      "Batch 2's header maps the series: v. 21 = 15, v. 29 = 21, v. 31 = 23, v. 33 = 25, v. 38 = 30, v. 39 = 31 (the modern separator « Pascal / autographe / et copies »), v. 40 = 32. Batch 3 continues 33 (v. 41 R) to 42 (v. 51 R), with 35–37 blank. The 1888 certificate's blank leaves (22, 24, 29, 35, 36) fall on blank leaves of the series, as the transcriptions note. The BnF notice divides the volume at Fol. 1 and Fol. 31. Delisle 1888 counts « huit feuillets » in Libri's Pascal part; the written leaves from 32 to 42 are 32, 33, 34, 38, 39, 40, 41, 42.",
    ours:
      "The concordance of the notice's « Fol. 31 » and Delisle's count with the transcriptions' series. No \\folio{} has been written on the strength of it. Delisle's « Seize feuillets écrits par le Père Mersenne » for ff. 1–30 was not reconciled: the series there counts pasted slips and printed figures as leaves, and which sixteen Delisle meant is not established.",
    literature: [
      "BnF Archives et manuscrits, notice NAF 5176 — read: sub-units at Fol. 1 and Fol. 31; 42 feuillets; microfilm MF 16621.",
      "Delisle 1888, p. 167 — read.",
    ],
    status: 'candidate',
    settle:
      "A person looks at the rectos of views 9–51 for a pencil foliation distinct from the ink series. If there is none, the ink series is the foliation and the three transcriptions can write \\folio{} from it, which would let pieces.json record the two parts at ff. 1–30 and 31–42.",
  },
  {
    id: 'naf-5176-genoese-lottery-odds',
    cote: 'naf-5176',
    pages: 'views 49 R–51 L (hand D)',
    kind: 'mathematical',
    claim:
      "Hand D's « Hasard » at views 49–51 of NAF 5176 computes, for a yearly draw of 5 names out of 100 « à Gennes » and bankers paying 20000, 5000, 300 and 4 for one on 5, 4, 3 and 2 hits, the full distribution of hits C(5,k)·C(95,5−k). It writes the binomials as figurate numbers (« triangle de 94 », « tetraedre de 93 », « triangle triangle de 92 ») and justifies them. It then derives the bettor's expected return, 21326600 in 75287520 (about 0.283 per pistole staked). This analysis could not be checked against the literature on the Genoese lotto; the entry claims no priority, the leaf being undated.",
    basis:
      "C(100,5) = 75287520 (« multiplier seulement 80 par 97, 98 et 99 »); 475, 44650, 1384150, 15917725 draws with 4, 3, 2, 1 of the five, and a remainder 57940519 = C(95,5) — all right. The sum 1·20000 + 475·5000 + 44650·300 + 1384150·4 = 21326600, set against 75287520 « comme 1 à un peu plus de 3 1/2 », and against it without the 2-hit payment « un peu plus de 4 3/4 » — both right. The « fondement » derives C(95,2) = 94 + 93 + … + 1 by a counting argument. Two intermediate odds are wrong on the leaf, 3764 3/4 for 3764 3/8 and 13 1/2 for 13 1/3. Delisle 1888 already records the piece by its incipit, reading « d'entre les cent sénateurs », which is where the transcription has illegible words.",
    ours:
      "The recomputation, the identification of the figurate numbers with binomial coefficients, and the reading of the final comparison as an expected return. The number 100 is taken from the leaf's arithmetic, not from Delisle.",
    literature: [
      "Delisle 1888, p. 167 — read: records the piece (« Hasars. C'est la coustume à Gennes d'eslire ou plutost de tirer au sort tous les ans d'entre les cent sénateurs… ») without its content.",
      "Wikipedia, « Lottery » (English) — read for orientation only: Genoese betting on 5 names drawn from 90 candidates of the Great Council twice a year. Not a source for the history of the probabilistic analysis.",
      "D. R. Bellhouse, « The Genoese Lottery », Statistical Science 6 (1991), 141–148 — sought on Project Euclid and NOT read: the request was refused. It is the obvious first place to check which early analyses of the Genoese lotto the literature records.",
      "Not searched: the eighteenth-century analyses usually cited for the lotto (Euler's memoirs on the « loterie génoise », Nicolaus Bernoulli), and any study of Libri's no. 1848.",
    ],
    status: 'unsearched',
    settle:
      "Read Bellhouse 1991 and the sources it cites for the earliest known computations of lotto odds. Only then can it be said whether an undated seventeenth-century French computation of this kind is recorded. A date for hand D would have to come from elsewhere; the leaf gives none.",
  },
  // --- NAF 9544 — /find-novelty, 22 September 2026, on claude-opus-5-5, the
  // model that wrote transcripts/naf-9544/naf-9544.modern.tex. Six entries, to
  // be appended to FINDINGS in src/content/findings.ts by the coordinator.
  // Search conditions for this pass: the web_search tool returned HTTP 403,
  // the BnF Archives et manuscrits site and Gallica's SRU returned 403 to
  // WebFetch, and the Google Books API returned 429; what was searched was
  // therefore EMLO's Solr index, the Internet Archive (full text of the
  // volumes named below) and DBNL. Every entry says which.
  {
    id: 'naf-9544-mersenne-petau-de-waard',
    cote: 'naf-9544',
    pages: 'views 33, 37–40 (the letter on the leaf the running ink series numbers 25)',
    kind: 'codicological',
    claim:
      "Mersenne's letter to Denis Petau and the sheet of observations it sent — the pole height at Paris from β Ursae Minoris on 3 January 1621, from the polar star on 2–5 January 1621 and from the Sun on 23 and 25 December 1620 — are NOT new: de Waard printed them as letter 28 of the Correspondance du P. Marin Mersenne, tome I, pp. 208–214, and EMLO catalogues the letter at « nouv. acq. fr. 9544, f. 25r ». The entry is kept, matched, for the folio, which it lets this edition use, and for the arithmetic, which this edition checked.",
    basis:
      "The letter (view 39 R, dorse view 40) is signed « Mar. Mers. M. », asks Petau to return « quelques observations … de Jan. 1621 » on « la hauteur du pole pour latitude de Paris », and names « le R. pere Grandamy » (read with doubt). The observation sheet (view 38, verso view 39 L) is folded as a letter and addressed « Au Reverend pere Denis Petau de la Société de Jesus Au College de Clermont ». The sale cutting on view 33 (« Vente Charavay, 6 février 1889 ») describes both. EMLO's record of the letter adds, in a note, that « in an appendix to this letter, Mersenne passes on some astronomical observations ».",
    ours:
      "The recomputation of the sheet, and only that. The ecliptic-to-equatorial conversion, done on the leaf by ruler and compass on a projection onto the solstitial colure and by sine tables, is exactly sin δ = sin β cos ε + cos β sin ε sin λ; every sine, product and difference on the leaf is right, and the declination 75°47′20″ is one second from the exact value. The one error is 90° − 75°47′20″ written 14°12′35″ for 14°12′40″, so that the pole height 48°47′35″ should be 48°47′40″ on the sheet's own data; the transcription had flagged it. The polar-star mean 48°45′37½″ and half-difference 2°43′7½″ are right, and the two solar declinations agree with Tycho's obliquity to 3″. Whether de Waard's edition notes the 5″ slip was not checked. EMLO dates the letter 1625, marked inferred and uncertain (« Mersenne writes in this letter about topics which interested him in April 1625 »); the leaf carries no date and this edition adopts none.",
    literature: [
      "Early Modern Letters Online, Solr index (emlo.bodleian.ox.ac.uk/solr/works and /solr/manifestations), queried 22 September 2026 — read: work 3ee3e977-f10e-4ebf-8208-8e2d1344fb3c, « 1625: Mersenne, Marin … to Pétau, Denis », language « French (main language), Latin (some) »; manuscript manifestation « nouv. acq. fr. 9544, f. 25r »; printed manifestation « Correspondance du P. Marin Mersenne, ed. Cornelis de Waard et al., vol. 1, letter 28, pp. 208–14 ». A search of the manifestations for « 9544 » returns this letter and no other item of NAF 9544.",
      'De Waard, Correspondance du P. Marin Mersenne, tome I (1933) — NOT read: on the Internet Archive it is access-restricted (see latin-11195-collective-title-no-letters). Known here only through EMLO.',
    ],
    status: 'matched',
    settle:
      "Settled against EMLO on 22 September 2026. What remains is to open de Waard t. I, letter 28, and check (a) that its appendix is this sheet, (b) its folio citation for the observation sheet (the running series gives 24), and (c) whether it notes the 14°12′35″ slip. The transcription must not be corrected from de Waard's text: its unread words stay unread until a human reads the leaf.",
  },
  {
    id: 'naf-9544-running-ink-series-is-foliation',
    cote: 'naf-9544',
    pages: 'views 4–54 (ff. 1–36)',
    kind: 'codicological',
    claim:
      "In NAF 9544 the thin ink figure at the top right of each leaf, running 1 (view 4) to 36 (view 54) without a gap, is the foliation the literature cites: EMLO gives Mersenne's letter as « nouv. acq. fr. 9544, f. 25r », and the letter's leaf (view 39 R) carries that series' figure, read 25 or 26 by the transcription and forced to 25 by its neighbours. This yields a view-to-folio table for the whole album, which no source searched gives, the album having been cited by folio only.",
    basis:
      "The three transcriptions read the series independently, batch by batch, and each declined to write \\folio{} from a greyscale scan: 1 (v. 4), 2 (v. 5), 3 (v. 6 R), 4 (v. 7), 5 (v. 8), 6 (v. 9 R), 7 (v. 11), 8 (v. 12), 9 (v. 14), 10 (v. 15 R), 11 (v. 17, receipt), 12 (v. 17, wrapper), 13 (v. 18), 14 (v. 20, wrapper), 15 (v. 20, slip), 16 (v. 21), 17 (v. 22 R), 18 (v. 24), 19 (v. 27), 20 (v. 30), 21 (v. 31), 22 (v. 32 R), 23 (v. 33), 24 (v. 38), 25 or 26 (v. 39 R), 26 (v. 41), 27 (v. 42), 28 (v. 44 R), 29 (v. 45 R), 30 (v. 46 R), 31 (v. 47 R), 32 (v. 48 R), 33 (v. 51), 34 (v. 52 R), 35 (v. 53 R), 36 (v. 54 R). It ends on 36, the count of the binder's certificate on view 3 (« Volume de 36 Feuillets — 27 Novembre 1899 »). EMLO's « f. 25r » for the letter coincides with the figure on its leaf, and with 24 on the leaf before and 26 on the leaf after, which fixes the doubtful figure on view 39 R as 25.",
    ours:
      "The concordance itself. It rests on one external citation, EMLO's, and on the unbroken run; the series was not seen on the images by this pass, which read only the transcriptions. No \\folio{} has been written into any transcription on the strength of this entry, and changing the files is a separate decision. Versos are not numbered, so f. Nv is the left page of the view after f. Nr where the leaf is shown opened.",
    literature: [
      "EMLO, manuscript manifestation c26f0df2-6416-4d33-93f1-17575f4c67f3 — read: « nouv. acq. fr. 9544, f. 25r ».",
      'BnF Archives et manuscrits, notice for NAF 9544 — NOT read: the site returned HTTP 403 to this pass. Whether the notice gives a leaf count or a contents list by folio is therefore unknown here.',
    ],
    status: 'candidate',
    settle:
      "One look at view 39 R and at any two other leaves on the full-resolution images, to confirm that the figure is the library's (not a dealer's) and reads 25 there; or the BnF notice, if it lists the contents by folio. Either would let the three transcriptions write \\folio{} and pieces.json record the album piece by piece.",
  },
  {
    id: 'naf-9544-libri-description-supplement-latin-218',
    cote: 'naf-9544',
    pages: 'views 41–55 (the description); views 54–55 (supplément latin 218)',
    kind: 'codicological',
    claim:
      "Views 41–55 of NAF 9544 carry a French description of five Roberval manuscripts headed « Manuscrit de Roberval. par G. Libri », and its account of « MS. suppl. lat. 218 », three volumes, describes today's Latin 11195 as its tome I, mark for mark, and gives a contents list, folio by folio, for tomes II and III — the two volumes of the group Latin 11195–11197 that the BnF does not describe and has not digitised. No source searched cites this description.",
    basis:
      "Libri: tome I « porte au r. du 2e feuillet le n° 171 et le titre : [De] recognitione æquationum, au v. le n° 26. L'ouvrage commence au feuillet suivant et contient 37 pages », with quadratics in four chapters, cubics in six, quarto-quadratics in ten, and ends with « une petite dissertation latine sur l'art de voler ; et … un article italien avec figures » naming Galileo and Archimedes. The project's transcription of Latin 11195 reads, independently: the old shelfmark « Suppl.t lat. 218. A. » on the flyleaf (v. 1) and « Suppl.t Lat. no 218. » / « Suppl.t l. 218. + I. » on v. 3; the title leaf v. 2 R with an ink « 171 » over « De Recognitione Æquationum »; « 26 » on its verso (v. 3 L); the treatise paginated 1 to 37 (v. 3 R – 23 R), Caput 1–4 quadratic, six cubic capita, ten quarto-quadratic; then « Ars Volandi », Latin notes on flight and an Italian treatise with two drawings naming Galileo, Sagredo and Archimedes (v. 26–37). For tome II (41 ff., « n° 27 » on f. 2v, « n° 119 » on f. 3r) Libri lists an Appendix ad tractatum de legitimo Dioptrarum usu (f. 3r), a problem to Mersenne of 10 November 1642 (f. 17r), a letter extract to Mersenne of 3 June 1639 (f. 19r) and the De Vacuo to Des Noyers of May 1648 (f. 25r); for tome III (« 68 » ff., second figure blotted; « n° 28 » on f. 1v, « n° 172 » on f. 2r) ten items from f. 2r to f. 55r: Roberval to Torricelli, Kalends of January 1646; Huygens, Leiden, [2?] October 1646; Torricelli to Roberval and to Mersenne, 7 July 1646; Torricelli to Carcavi, 8 July 1646; Fermat's new use of radicals in analysis; a copy of Fermat to Carcavi, 20 August 1650; and others.",
    ours:
      "The concordance of tome I with Latin 11195, from the two transcriptions. Two further identifications are offered as leads and not asserted. (1) Which of Latin 11196 and 11197 is Libri's tome III: Adam and Tannery cite Roberval's letter to Torricelli of 1 January 1646 at « lat. 11196, f. 1 », and it is the first item of Libri's tome III (his f. 2r, after a flyleaf numbered 28 on its verso), which points to Latin 11196 = tome III; but the BnF concordance recorded in latin-11195-collective-title-no-letters gives 11196 = Supplément latin 218/2, and the leaf counts do not settle it (tome II, 41 ff., against 40 ff. for 218/3; tome III, « 68 » read with a blotted figure, against 55 + 7bis for 218/2). (2) Libri's Huygens letter, dated Leiden, [2?] October 1646, on the motion of bodies and the parabola of projectiles, answers to Christiaan Huygens's letter to Mersenne of [28 October 1646], which the Œuvres complètes say Henry printed « d'après une copie de la Bibliothèque Nationale ». The description is not attributed beyond its heading: whether it is Libri's autograph is not settled by the leaves. It bears « Vente B. Boncompagni, VI. Autogr. (1898), n° 673 ». No date is inferred for it.",
    literature: [
      "The project's transcription of Latin 11195 (transcripts/latin-11195/batch-01.fr.tex, batch-02.fr.tex) and the entries latin-11195-collective-title-no-letters and latin-11195-recognitione-aequationum, whose BnF readings (the group title, the concordance Supplément latin 218/1–3 = Latin 11195–11197, no contents described, only 11195 digitised) are relied on and not re-read: the BnF site returned 403 to this pass.",
      "Adam and Tannery, Œuvres de Descartes IV, 571, as quoted in latin-11195-collective-title-no-letters — not re-read.",
      "Œuvres complètes de Christiaan Huygens, tome I, no. 14 (DBNL, huyg003oeuv01_01_0015) — read: « La minute se trouve à Leiden, coll. Huygens … Elle a été publiée par M. Henry, d'après une copie de la Bibliothèque Nationale à Paris, qui diffère de la minute. » The shelfmark of that copy is not given there.",
      "EMLO, Solr index — searched for manuscript manifestations carrying « 11195 », « 11196 », « 11197 », « 7226 » or « 12279 »: none at the BnF (three hits, all Hartlib Papers). Its Roberval–Torricelli letters of 1643–1647 carry printed sources only.",
      "Not searched, and the first place this can fail: Charles Henry, Huygens et Roberval. Documents nouveaux (Leiden, 1880), which printed from the BnF the copy the Huygens Œuvres mention and very probably describes the Supplément latin 218 volumes; an Internet Archive search on its title found nothing, and Google Books returned 429. Also not searched: Libri's own publications, for a printed version of this description; the Boncompagni sale catalogue of 1898.",
    ],
    status: 'candidate',
    settle:
      "Read Henry 1880 for any description of Supplément latin 218 or citation of Libri's inventory; if it has one, this entry becomes matched. Independently, the reading room or the BnF notices with folios would settle which of Latin 11196 and 11197 is Libri's tome III.",
  },
  {
    id: 'naf-9544-libri-recognitione-other-redaction',
    cote: 'naf-9544',
    pages: 'view 54 (Libri on tome I); Latin 11195 views 2–23',
    kind: 'codicological',
    claim:
      "The anonymous « De Recognitione Æquationum » of Latin 11195 is not the text printed under Roberval's name with the same title in the Académie's Mémoires … avant son renouvellement en 1699 (tome VI of the Paris edition, tome III of the Hague reprint of 1731, pp. 71 ff., « auctore Ægidio Personerio de Roberval »), but it teaches the same doctrine in the same vocabulary — positiva supra, positiva infra, constitutio, recognitio. Libri made this comparison on view 54 of NAF 9544 and judged that « la rédaction et la disposition des matières ne ressemblent pas à celles du manuscrit ». This partly answers the check that latin-11195-recognitione-aequationum leaves open.",
    basis:
      "Libri, view 54: « Un ouvrage [du] même titre est imprimé dans le 6e vol. des anciens mém[oires] de l'Académie des Sciences, mais la rédaction et la dispo[sition] des matières ne ressemblent pas à celles du manuscrit. » The printed text, read here in the Hague 1731 tome III, opens « Æquationem recognoscere, est statum illius examinare … » and treats the quadratics in a single « Caput unicum » before « Caput primum » of the cubics; the manuscript opens « Ideo is tractatus d[icitu]r de æquationum recognitiōe quia in ipso investigantur modj … » and gives the quadratics four capita (v. 4–5). Both divide true sides into « positiva supra » and « positiva infra ». The printed volume's contents list also carries « De resolutione geometrica planarum et cubicarum æquationum », the Torricelli–Roberval letters, and the « Observations sur la composition des mouvemens », whose last example is the thirteenth, « de la Parabole de M. des Cartes » — which bears out Libri's statement that the printed Observations stop there.",
    ours:
      "The collation, which is slight: the opening sentences, the chaptering of the quadratics, the shared vocabulary. No attribution follows from it. That the manuscript shares the printed text's terms is consistent with its being a pupil's or a copyist's redaction of Roberval's teaching and with other explanations; its two citations of « D. Rob. » for borrowed lemmas are still what the leaves themselves say about Roberval. Libri's classing of the manuscript among « Manuscrits de Roberval » is a fact about Libri. The relation of the two texts beyond their openings and first chapters was not studied.",
    literature: [
      "Mémoires de l'Académie royale des sciences, contenant les ouvrages adoptez par cette Académie avant son renouvellement en 1699, Tome troisième, La Haye, P. Gosse et J. Neaulme, 1731 — Internet Archive bub_gb_SsbZh3yaZiIC, OCR text read 22 September 2026: contents « Ouvrages de M. de Roberval », De recognitione æquationum at p. 71, its title page and first pages, the chapter heads. The Paris edition's tome VI, which Libri cites, was not opened.",
      "Internet Archive mmoiresdelacadm16fragoog (1736) and bub_gb_Y2s4OHfXijIC, bub_gb_-0_ltNh5y_YC, bub_gb_rNhNPvZJ618C (1731) — searched for « recognitione »: no hit; they are other tomes.",
      'Not searched: any study of Roberval\'s algebra that compares the printed De recognitione with manuscripts; Jean Itard and the Roberval literature named as unsearched in latin-11195-recognitione-aequationum.',
    ],
    status: 'candidate',
    settle:
      "Collate the manuscript and the printed text proposition by proposition — whether the printed text has the manuscript's limitations, its « D. Rob. » lemmas and its ten capita on the quarto-quadratics. Then update latin-11195-recognitione-aequationum, whose settle this entry answers in part; that entry has not been edited.",
  },
  {
    id: 'naf-9544-germain-fragment-idee-fondamentale',
    cote: 'naf-9544',
    pages: 'views 21–23 (the leaves paginated 16 and 17)',
    kind: 'codicological',
    claim:
      "NAF 9544 holds a two-leaf philosophical fragment headed « [Ce qui suit s'est trouvé dans les papiers laissés par Mlle Germain] », on the fundamental idea of a science, which is printed neither in the Considérations générales sur l'état des sciences et des lettres (1833) nor in Stupuy's Œuvres philosophiques de Sophie Germain (1896), including its Pensées diverses.",
    basis:
      "The fragment runs from « L'idée fondamentale d'une science n'est pour celui qui en commence l'étude que la déterminante du sujet de cette science » to « jamais compliquées de considerations qui lui soient étrangères ». It quotes, underlined, a doctrine it attacks — « l'inconnu est dans le connu ; lorsque l'on apprend on va du même au même ; une science ne renferme qu'une seule idée » — and it answers the claim that reasoning is « une operation mécanique exécutée sur des signes » with « La certitude mathématique tient a l'identité du sujet et la langue des calculs est bien faite parceque … ». The heading, in a heavier pen, and the wrapper on view 20, « Sofia Germain (autogr.) », carry the attribution.",
    ours:
      "The negative search, which is only as good as the OCR it ran on. The identification of the doctrine attacked with Condillac's is the modernised reading's and is not part of the claim. The attribution to Germain is the heading's and the wrapper's; the transcription found the hand compatible with her autograph at Français 9115 view 222 and did not conclude.",
    literature: [
      "Considérations générales sur l'état des sciences et des lettres aux différentes époques de leur culture, 1833 — Internet Archive considrationsgn00germgoog, full OCR text searched 22 September 2026 for « idée fondamentale », « signes de signes », « même au même », « opération mécanique », « inconnu est dans », « inégalement connu », « science toute entière », with loose patterns for OCR damage: no hit. « La langue des calculs » occurs, in other contexts.",
      "Œuvres philosophiques de Sophie Germain, suivies de pensées et de lettres inédites, ed. H. Stupuy, 1896 — Internet Archive oeuvresphilosoph00germ, full OCR text searched for the same phrases and for « certitude mathématique », « la déterminante »: no hit; the Pensées diverses were scanned for « signe », « fondament », « connu », « identit », « définition »: nothing matching.",
      "First pass, not searched: Henry 1879; the first edition of Stupuy (1879); Bucciarelli and Dworsky 1980; Del Centina and Fiocca 2018 (paywalled, per the NAF 4073 entries). Web search was unavailable (HTTP 403).",
      "C. Henry, Revue philosophique 8 (1879), 619–641 (running head « Manuscrits de Sophie Germain »; the volume's table lists it as « Documents inédits sur Sophie Germain ») — read 25 October 2026 in the archive.org OCR (revuephilosophiq08pariuoft). It prints early drafts of the Considérations générales against Stupuy's text (pp. 620–623), one piece from Français 9118 with a description of a second, sixteen pieces from NAF 4073 (Nos. II–XVII), and conclusions of two musical memoirs from NAF 298 (pp. 638–640). It does not print this fragment; the OCR has none of « idée fondamentale », « même au même », « inconnu est dans », « opération mécanique », « certitude mathématique », « la déterminante », « langue des calculs ». Henry says (p. 619) that Stupuy's Pensées were taken from Français 9114, and ends (p. 641) by listing what the Bibliothèque nationale holds of hers without any album of autographs.",
      "Stupuy 1879, first edition (Paris, Paul Ritti), as Henry describes it — NOT read: no copy was found on the Internet Archive. The 1896 edition (oeuvresphilosoph00germ) was searched again in its OCR, 25 October 2026, for « fondamentale », « déterminante », « langue des calculs »: the hits are in other contexts.",
    ],
    status: 'candidate',
    settle:
      "Henry 1879 has been read and does not print the fragment. What remains: read Stupuy 1879 (Paul Ritti) for « l'idée fondamentale d'une science », and look in Français 9114, the source of Stupuy's Pensées by Henry's account, for another state of the fragment or for the « papiers laissés » its heading names. A printed text makes the entry matched; another state in Français 9114 makes it a codicological concordance instead.",
  },
  {
    id: 'naf-9544-germain-purchase-1884',
    cote: 'naf-9544',
    pages: 'views 20, 24–28',
    kind: 'historical',
    claim:
      "The Germain fragment of NAF 9544 was bought in Paris for Baldassarre Boncompagni on Monday 30 June 1884, from the « cabinet Dubrunfaut », and sent to him in Rome the next day; it later passed with his collection into the album the BnF bound in 1899. No source searched records this provenance.",
    basis:
      "Dated sources on the leaves: a telegram received at Rome on 28 June 1884, « ROME PARIS NO 32042 10 28/6/84 6/30 SR — RECU TELEGRAMME ACHAT AUTOGRAPHE GERMAIN », addressed « BALTHASAR BONCOMPAGNI PALAIS PIOMBINO ROMA » (views 27–28); a telegram received at Rome on 30 June 1884 at 19 h, deposited in Paris on the 30th at 4.35, « GERMAIN ACHETE 29 PART DEMAIN », same addressee (« BONCOMPAGNIE » on the strip; views 24–26); and the slip under the wrapper « 677 / Sofia Germain (autogr.) », « Sous ce pli l'autographe de Sophie Germain, acheté le lundi, 30 juin, (cabinet Dubrunfaut). La couverture imprimée Charavay sera envoyée avec une brochure quelconque. A. M. » (view 20). 30 June 1884 was a Monday.",
    ours:
      "The weekday computation, which is what ties the slip, which has no year, to the telegrams of 1884; the order of the operations (order received on the 28th, purchase and dispatch announced on the 30th). The « 29 » of the second telegram has no unit and is not interpreted. The initials « A. M. » are not resolved: Boncompagni's Paris correspondents are the place to look, and none is named here. That the wrapper's « 677 » is the piece's lot number in the Boncompagni sale of 1898 (the Libri description in the same album bears « Vente B. Boncompagni, VI. Autogr. (1898), n° 673 ») is an inference from proximity and is not claimed. The telegrams' year rests on the printed strip « 28/6/84 » and on a hand-completed « 188[4] » whose last figure is ill-formed.",
    literature: [
      "Not searched in substance: web search was unavailable (HTTP 403), and nothing on Boncompagni's autograph purchases, the Dubrunfaut sale or the 1898 Boncompagni sale catalogue could be reached. The entry is written as the leaves give it so that the check can be made.",
      "Del Centina and Fiocca 2018 — not read (paywalled); a thorough account of Germain's manuscripts may record the provenance of this piece.",
    ],
    status: 'candidate',
    settle:
      "Find the catalogue of the Dubrunfaut autograph sale of June 1884 (Charavay, by the slip) and the Boncompagni sale catalogue of 1898, part VI, lots 673 and 677: the first would give the lot and the price (and perhaps the « 29 »), the second would confirm the passage through Boncompagni's collection to the BnF.",
  },
  // NAF 5161 — find-novelty pass, 22 September 2026, on claude-opus-5-5 (Opus 5.5),
  // the model that wrote transcripts/naf-5161/naf-5161.modern.tex. Five entries, to be
  // merged into FINDINGS by the coordinator. Web search was unavailable in this session
  // (HTTP 403 on every query); the literature was read as full-text OCR from archive.org
  // (Delisle 1888: cataloguelibri00bibl; Tannery 1893: lacorrespondanc00tanngoog;
  // Adam–Tannery I, II, III, IV, V, X and Supplément: uvresdedescartesNNdesc,
  // suoeuvresdedesca00desc). The BnF Archives et manuscrits notice for NAF 5161 refused
  // the request (HTTP 403) and was not read.
  {
    id: 'naf-5161-foliation-concordance',
    cote: 'naf-5161',
    pages: 'views 3–42 (ink series 1–20); ff. 1, 5, 11, 14, 15–18 as cited',
    kind: 'codicological',
    claim:
      "The folios by which the literature cites NAF 5161 are the ink series 1–20 that the transcriptions read on the rectos and decline to write as foliation. On that series the three anonymous pamphlets against Descartes's Géométrie — « Deffauts de quelques reigles » (f. 1), « Erreurs du Sr des Cartes touchant le nombre des Racines » (f. 5) and « Qu'il est faux que les Equations qui ne montent que jusques au quarré… » (f. 11) — are at views 3–9, 11–20 and 23–26. The copy of Roberval's réplique (f. 14) is at views 29–30, and Roberval's Observation on the centre of agitation (ff. 15–18) at views 31–39, with the figure leaf f. 17 at view 36 and view 34 a second exposure of f. 16r. The sources searched give folios and never views.",
    basis:
      "The transcriptions' headers read the larger ink figure on each recto: 1 (v. 3), 2 (v. 5), 3 (v. 7), 4 (v. 9), 5 (v. 11) … 9 (v. 19), 10 (v. 21, blank), 11 (v. 23), 12 (v. 25), 13 (v. 27), 14 (v. 29), 15 (v. 31), 16 (v. 33 = v. 34), 17 (v. 36), 18 (v. 38), 20 (v. 42). The figure on v. 40, f. 19r, is under a blot. The 1888 certificate on view 2, « Volume de 20 Feuillets / Le Feuillet 10 est blanc », agrees with it. Each literature citation lands on the incipit it names. Tannery's f. 11 is the « Qu'il est faux » title at v. 23; f. 5 is « Erreurs » at v. 11; f. 1 is « Deffauts » at v. 3; f. 14 is « Copie de la lettre de Mr Roberval », « J'ay 4 choses a repliquer », at v. 29; ff. 15–18 run from « Nous conuenions de Definition » (v. 31) to « mes conclusions du Centre d'agitation » (v. 39). A second, smaller and older series (63–71, 73–74, a struck 48, 58–62, 54) breaks twice and is not what is cited.",
    ours:
      "The folio-to-view concordance, and the identification of the cited folios with the ink series. No \\folio{} has been written on the strength of it. The texts and their folios are the literature's. The transcriptions separate the hands, which the sources searched do not: one hand for ff. 1 and 5, another for f. 11. Tannery 1893, p. 37, thinks f. 11 probably « de la même main » as the other two, in a sentence where « main » may mean author. That point is recorded here, not claimed.",
    literature: [
      "P. Tannery, La correspondance de Descartes dans les inédits du fonds Libri (1893), pp. 36–37 — read (archive.org OCR). « Le MS. … fr. n. a. 5161, formé avec les papiers de Roberval du fonds Libri, contient trois pièces… l'une (f° 11)… (f° 5) Erreurs… (f° 1) Défauts… ». P. 66 — read: the réplique « conservée par une copie de la main de Mersenne… fr. n. a. 5161, folio 14 », and Roberval's draft in « fr. n. a. 1086 [OCR], f° 86 à 89 ».",
      "Adam and Tannery, Œuvres de Descartes I, p. 481 (note to p. 480, l. 15), « MS. fr. n. a. 5161, f° 1 »; II, p. 269 note a and pp. 460 and 508–509, the three pamphlets, f° 1; IV, p. 420, CDXXXVI « Roberval à Cavendish pour Descartes [mai 1646]. Copie MS., Bibl. Nat., fr. n. a. 5161, f° 15-18 »; IV, p. 502, CDXLVII, copy « de la main de Mersenne… 5161, f° 14 » — all read (archive.org OCR).",
      "Delisle, Catalogue des manuscrits des fonds Libri et Barrois (1888), p. 172, no. CXXV « Nouv. acq. franc. 5161 (Libri, 1861) » — read. It lists the pieces by title and incipit, with no folios.",
      "BnF Archives et manuscrits, notice NAF 5161 (ark:/12148/cc40798j/cd0e86) — NOT read: the request was refused (HTTP 403). It may divide the volume by folio and should be checked.",
      "Not searched: de Waard et al., Correspondance du P. Marin Mersenne (vols. VIII and XIV would cite these leaves for 1638–1639 and 1646), which is not digitised.",
    ],
    status: 'candidate',
    settle:
      "A person looks at the rectos for a pencilled foliation distinct from the ink series. If there is none, the ink series is the foliation the literature cites. The three transcriptions can then write \\folio{}, and pieces.json can record the five pieces at ff. 1–4, 5–9, 11–12, 14 and 15–18.",
  },
  {
    id: 'naf-5161-rational-triangle-note',
    cote: 'naf-5161',
    pages: 'views 27–28 (f. 13r–v)',
    kind: 'codicological',
    claim:
      "NAF 5161 f. 13 (views 27–28) carries an unsigned working note, in a hand found nowhere else in the volume. It asks for a primitive right triangle whose area is six times a square and which is not similar to 3, 4, 5, and derives the rational triangle 7/10, 120/7, 1201/70 of area 6; its verso runs the same chain from 5, 12, 13 (area 30). None of the sources searched records this leaf. Delisle's 1888 description of the volume passes from the copy of Roberval's letter to the memoir on the centre of agitation without it, and Tannery 1893 and Adam–Tannery do not mention it.",
    basis:
      "View 27: « Il faut trouver un Δ primitif dont l'aire soit un sex[tu]ple quarré et qui ne soit pas semblable au triangle de 3. 4. 5. ». The rule is to form a second triangle from the two smaller sides and a third from the two greater sides of the second, then divide. The table reads 3 4 5 / 7 24 25 / 49 1200 1201 and the quotients 7/10, 120/7, 1201/70. View 28, sideways: 5 12 13 / 119 120 169 / 14161 40560 42961, with « 2704 », « 52 » and « 13 12 5 | 30 ». All the numbers check: 49·1200/2 = 6·70², and 40560 = 15·52².",
    ours:
      "The recomputation, and the general form of the rule. From a triangle (a, b, c) of area n, the triangle generated by c² and 2ab has sides (a²−b²)², 4abc², c⁴+4a²b² and area n·(2c(a²−b²))²; the leaf's divisor is 2c|a²−b²|. The observation that this is the duplication of the point (c²/4, c(b²−a²)/8) on y² = x³ − n²x is also ours. The method is classical and is claimed as nobody's discovery. The finding is that this leaf exists here, unrecorded, not that its mathematics is new. The hand is not attributed. Two words are doubtful on the transcription (« rectangle » interlined, « nombre » in the sentence on the even side), and « 119 » is a doubtful reading confirmed by 12² − 5² = 119.",
    literature: [
      "Delisle 1888, p. 172, no. CXXV — read: lists the three pamphlets « par Roberval », the « Copie de la lettre de M. Roberval… De la main du P. Mersenne », the « Mémoire de 6 pages » on the centre of agitation and the Fabri letter; nothing on f. 13.",
      "Tannery 1893 — searched by keyword in the full OCR for « 1201 » and « sextuple »: nothing. Its description of NAF 5161, pp. 36–37, names only the three pamphlets.",
      "Adam and Tannery I–V, X and Supplément — OCR searched for « 1201 » and « sextuple »: nothing.",
      "Not searched: the Correspondance du P. Marin Mersenne (not digitised); Dickson, History of the Theory of Numbers II, ch. XVI (congruent numbers), for seventeenth-century manuscript witnesses of this construction; Œuvres de Fermat II and the Frenicle literature.",
    ],
    status: 'candidate',
    settle:
      "Check the index of manuscripts of the Correspondance du P. Marin Mersenne for NAF 5161 f. 13. If it is printed or described there, the entry becomes matched. The BnF notice, unread here, may also describe it.",
  },
  {
    id: 'naf-5161-centre-of-percussion-ratio-inverted',
    cote: 'naf-5161',
    pages: 'views 36 and 38 (ff. 17r, 18r)',
    kind: 'mathematical',
    claim:
      "In the copy of Roberval's Observation on Descartes's centre of agitation, the proportion that constructs the centre 5 of the cylindrical surface CGHF reads « comme l'arc LM est à sa corde LM, ainsy le demy-diametre IN soit à I5 ». That is inverted. It gives I5 = r·sinα/α, the centre of gravity of the arc, between I and N, whereas the same paragraph puts this centre between N and S and the figure leaf draws 5 beyond N. The correct construction is chord to arc, I5 = r·α/sinα, which is the centre of oscillation of the shell. Adam–Tannery IV, 426, ll. 9–11, prints the inverted proportion without note, and its éclaircissement, p. 428, calls Roberval's solution exact.",
    basis:
      "View 38: « … il n'y a que ceux qui sont dans la ligne G H qui agissent… par le poinct N… tous les autres le faisant en dehors entre N et S: & partant le centre d'agitation… est aussy entre N et S », then « comme l'arc L M est à sa corde L M, ainsy le demy-diametre I N soit à I 5, et le poinct 5 sera le centre demandé ». View 36, the figure: on the vertical I N, from the top, 3, O, P, Q, N, R, 5, S. View 32 orients the two other ratios correctly: IO = (2/3)r·chord/arc for the centre of gravity, IQ = (3/4)r·arc/chord for the centre of percussion. Composing the shells with the corrected ratio gives exactly IQ.",
    ours:
      "The recomputation: for a thin shell of radius r and half-angle α, I/(Md) = r²/(r sinα/α) = rα/sinα, between r and r/cosα. The inference that the text, not the figure, is at fault is ours. The error may be the copyist's or the author's; the leaf does not say, and the entry does not decide.",
    literature: [
      "Adam and Tannery, Œuvres de Descartes IV, CDXXXVI, pp. 420–428 — read (archive.org OCR). The text at p. 426, ll. 9–11, has the inverted ratio. The variant apparatus from Clerselier III, letter 87, records only « I 5] I S » at l. 11, so Clerselier, as collated there, has the same orientation. The éclaircissement, p. 428, says Roberval's « solution est exacte » and does not comment on this line.",
      "Tannery 1893 — read on the réplique (pp. 66 ff.); it does not print the Observation.",
      "Not searched: P. Costabel, « La controverse Descartes–Roberval au sujet du centre d'oscillation » (Revue des sciences humaines, 1951); the Correspondance du P. Marin Mersenne XIV (1646); Clerselier III itself, which was not opened.",
    ],
    status: 'candidate',
    settle:
      "Read Costabel 1951 and the Mersenne correspondence for 1646 on this passage. If either notes the inversion, the entry becomes matched. Opening Clerselier III, p. 502, would show whether the printed tradition has the inversion independently of this copy.",
  },
  {
    id: 'naf-5161-fabri-letter-scalene-foci',
    cote: 'naf-5161',
    pages: 'view 42 (f. 20r); address panel view 41 (f. 19v)',
    kind: 'mathematical',
    claim:
      "The unsigned letter to « Mon R. Pere » on the Geometrical Theses of « le P. Fabri » proposes, as a theorem that « le P. Grinbergerus » demonstrated, a construction of the foci of a hyperbola cut from a scalene cone. The circle centred at the hyperbola's centre g with radius gE, where E is the foot on the cone's axis of the perpendicular from the vertex f, would pass through the foci. The construction is exact for a right cone and false in general for a scalene one. None of the sources searched discusses the mathematics of this letter.",
    basis:
      "View 42: « si dans une cone scalene bae, (car il n'y a pas de difficulté en un cone droit) l'on mesne un plan qui fasse un hyperbole de laquelle l'axe soit la ligne hghfi, et le centre g, ayant mesné du sommet f, une perpendiculaire fE, sur l'axe du cone AED, et que du centre g, et de l'intervalle gE, l'on descrive un cercle, ce cercle donnera les foyers ». The same letter generalises Fabri's fifth proposition correctly (segment gmh = sector gli + segment hk when arc hk = arc hi) and objects correctly to the seventh (infinitely many planes through an inner point cut parabolas).",
    ours:
      "Everything mathematical. For a right cone gE² = a² + b² was verified in coordinates. The counterexample: vertex at the origin, base circle centre (1/2, 0, −1), radius 1, in z = −1; the section by x = 1 is (z − 2/3)²/(16/9) − y²/(4/3) = 1, with c² = 140/45, while gE² = 128/45. Taking the altitude instead of the axis gives 25/9 = 125/45, also wrong. The transcription reads the third letter of « hghfi » with doubt, and « Pour ce » and one short word are unread. These do not touch the construction. Neither Fabri's theses nor Grienberger's demonstration was consulted, so whether they state the construction differently is not known.",
    literature: [
      "Delisle 1888, p. 172 — read: records the letter by incipit as « Lettre anonyme, adressée peut-être au P. Mersenne », and its closing « ce beau problesme de M. Roberval ». Nothing on its content.",
      "Tannery 1893 — OCR searched for « Fabri », « Grinberg », « cylindre oblique »: Fabri appears only as the author behind Mousnier's Tractatus de motu locali (Lyon 1646), p. 65 note, not for this letter.",
      "Adam and Tannery I–V, X — OCR searched for « Grinberg », « Grienberg »: nothing; « Fabri » only in unrelated letters.",
      "Not searched, and the first place this can fail: the Correspondance du P. Marin Mersenne, where an undated letter to Mersenne about Fabri's theses would be printed and annotated; the theses of Honoré Fabri themselves; Grienberger's printed works.",
    ],
    status: 'unsearched',
    settle:
      "Find the letter in the Correspondance du P. Marin Mersenne (by its incipit « vous pouuez mander au P. Fabri ») and read the editors' note. Then read Fabri's theses and the Grienberger text the letter alludes to, to see whether the construction is stated there for the scalene cone.",
  },
  {
    id: 'naf-5161-f14-libri-portfolio-1848',
    cote: 'naf-5161',
    pages: 'view 29 (f. 14r); view 2',
    kind: 'codicological',
    claim:
      "F. 14 of NAF 5161, the copy of Roberval's réplique of 1646, carries a modern ink note « (Du portefeuille 1848 de Libri.) ». Delisle 1888 assigns the volume as a whole to Libri's portfolio 1861, and the volume's own title leaf says « Libri 1860 ». Portfolio 1848 is, in Delisle's catalogue, the source of NAF 5175, NAF 5176 and NAL 2339–2341, the Fermat and Mersenne papers. None of the sources searched records that this leaf of NAF 5161 came from it.",
    basis:
      "View 29, left margin, in a modern hand: « (Du portefeuille 1848 de Libri.) ». View 2, the nineteenth-century title leaf: « Libri 1860 ». The older ink series breaks at this leaf: 73, 74 on ff. 12–13, a struck « 48 » on f. 14, then 58–62 on ff. 15–19. So f. 14 came from elsewhere than its neighbours.",
    ours:
      "The juxtaposition of the note, the title leaf and Delisle's portfolio numbers. The note is not dated or attributed here. Whether « 1860 » on the title leaf is a slip for 1861, or reflects a different count, is not settled.",
    literature: [
      "Delisle 1888, pp. 167–173 — read: « CXXIV. Nouv. acq. franc. 5160. (Libri, 1860.) », « CXXV. … 5161. (Libri, 1861.) », and portfolio 1848 for NAF 5176, NAL 2339, 2340, 2341 and NAF 5175.",
      "Tannery 1893, p. 36 — read: « formé avec les papiers de Roberval du fonds Libri »; no portfolio number for NAF 5161.",
      "Adam and Tannery IV, p. 502 — read: gives f° 14 as a copy in Mersenne's hand, no provenance note.",
      "Not searched: the BnF notice (refused, HTTP 403); Tannery and Henry, Œuvres de Fermat I, Avertissement, on the contents of portfolio 1848, already read for the naf-5176 entries, not re-read for this leaf.",
    ],
    status: 'candidate',
    settle:
      "Read the BnF notice and Tannery–Henry's account of portfolio 1848 for any mention of a Roberval or Mersenne leaf later bound into NAF 5161.",
  },
  // fr-12357 — Français 12357, first harvest, 22 September 2026, on claude-opus-5-5,
  // the model that wrote transcripts/fr-12357/fr-12357.modern.tex. Search conditions:
  // the web-search tool was refused (HTTP 403) and DuckDuckGo answered with a CAPTCHA
  // that was not attempted; what was searched was reached directly — the BnF OAI
  // record, the full texts of Adam and Tannery tomes I–III on French Wikisource,
  // Crossref, and the OEIS. Paywalled and undigitised sources are named as NOT read.
  // Re-check, 23 September 2026, same model, all three batches and the reading read
  // whole first. The web-search tool again answered HTTP 403; Gallica's SRU search
  // reset the connection; the Google Books API was over its daily quota; HathiTrust
  // full-text search answered with a bot challenge, which was not attempted; OpenAlex
  // search was paused. Reached and searched in full text: on archive.org, Tannery and
  // Henry, Œuvres de Fermat t. II (oeuvresdefermat02ferm), de Waard, Correspondance du
  // P. Marin Mersenne t. V (correspondancedu0005paul), Mersenne's Cogitata
  // physico-mathematica 1644 (fmarinimersennic00mers) and Novarum observationum 1647
  // (novarvmobservati00mers), Favaro's Opere di Galileo XVIII–XX (agh6462.0018–0020);
  // the BnF Archives et manuscrits notice ark:/12148/cc43548k; van der Miesen 2021 on
  // OAPEN; Gominet-Brun 2022 (Mosaïque). The OCR of these texts was searched, so a
  // number or a word the OCR mangled can have been missed.
  {
    id: 'fr-12357-ink-foliation',
    cote: 'fr-12357',
    pages: 'views 3–56 (ff. 1–26)',
    kind: 'codicological',
    claim:
      "In Français 12357 the fine ink figure at the top right of each recto is the library's foliation: the BnF record places the music tables « en tête du volume (fol. 1-2) », which are views 3–5, and the series reads 3 at view 6 and runs to 26 at view 55. From f. 3 to f. 15, f. Nr is view 2N; the fold-out leaf (view 32) and the two loose slips (views 34, 49) are not counted; the Paris academy's letter of 1643 is ff. 25r–26r, views 53–55. The literature already cites the volume by this foliation.",
    basis:
      "The three transcriptions read, one per recto and none on a verso: 3 (v. 6), 5 (v. 10), 6 (v. 12), 7 (v. 14), 8 (v. 16), 9 (v. 18), 10 (v. 20), 11 (v. 22), 12 (v. 24), 13 (v. 26), 14 (v. 28), 15 (v. 30), 16 (v. 33), 17 (v. 36), 18 (v. 38), 19 (v. 40), 20 (v. 42), 21 (v. 44), 22 (v. 46), 23 (v. 48), 24 (v. 51), 25 (v. 53), 26 (v. 55, underlined). The librarian's certificate on view 2 reads « Volume de 26 Feuillets 3 Août 1894 », and the BnF record gives 26 feuillets. The record's « fol. 1-2 » for the tables « des consonnes et des dissonances » and the « Disposition des tons et semi-tons » matches the plate of view 3 and the keyboard leaf of views 4–5, the leaves just before the « 3 » of view 6. Three printed folio citations land where the series puts them: fol. 10r at the foot (view 20, the remark on p. 111 of the book of songs), fol. 13r (view 26, the remark on p. 145 with Le Maire's syllables), and fol. 25 for the Latin piece (view 53).",
    ours:
      'The view-by-view concordance, and only that. The transcriptions deliberately wrote no \\folio{} because the series is in ink and not in the pale pencil this project takes for the library\'s foliation; they flagged it for a human look. The « (4 » in the title line of view 8, in a heavier stroke, is taken here as f. 4 on the strength of the series, which is an inference that no printed citation tests.',
    literature: [
      'BnF, OAI-PMH record oai:bnf.fr:gallica/ark:/12148/btv1b90609195 — read, 22 September 2026: title, « Papier. - 26 feuillets. - 330 × 220 mm », the tables at « fol. 1-2 », and the 1643 piece with no folio.',
      'BnF Archives et manuscrits, notice ark:/12148/cc43548k — read, 23 September 2026 (refused with HTTP 403 the day before): it describes the Latin piece as a sub-unit headed « Fol. 25 », which is view 53 and the ink « 25 »; it also says the Gallica images were made from the substitute microfilm (MF 33771), not from the volume.',
      'de Waard, Correspondance du P. Marin Mersenne, t. V (1959), full text on archive.org — read in the relevant passages: in the notes to letter 422 (Mersenne to Peiresc, about 20 April 1635), p. 139, footnote 1, the note on p. 111 of the book of songs is located in « f. fr. 12357 » at fol. 10 recto, at the foot; in the notes to letter 444 (Villiers to Mersenne, 10 June 1635), p. 236, footnote 3, the note on p. 145 is located at fol. 13 recto. Both agree with the ink series (views 20 and 26).',
      'Crossref, 22 September 2026, searched for studies of the volume and of Mersenne\'s annotated Harmonie: nothing surfaced that cites Français 12357 by folio; de Waard does, and Crossref does not index his notes.',
    ],
    status: 'matched',
    settle:
      "Nothing further is needed to use the series: de Waard in 1959 and the BnF notice cite this volume by it. What is still open is only whether the « (4 » of view 8 is f. 4 and whether views 32, 34 and 49 were left uncounted, which one look at the leaves settles; the \\folio{} marks can then be written and pieces.json can carry the 1643 piece as ff. 25r–26r.",
  },
  {
    id: 'fr-12357-academy-letter-1643',
    cote: 'fr-12357',
    pages: 'views 53–55 (ff. 25r–26r, see fr-12357-ink-foliation)',
    kind: 'historical',
    claim:
      "Français 12357 ends with a Latin piece dated « Lutetiae Calendis Julii anni 1643 » in which the « Academia Parisiensis » sets out fifteen numbered objections to Galileo's dialogues, page by page, says they had been written to Galileo while he lived and that his death forestalled sending them, and asks his Lincean friends to send their answers through the Genoese geometer Santini. The BnF catalogues the piece by its incipit; no edition or study of its text was found in the sources searched here.",
    basis:
      "The date is on the leaf, underlined (view 55). The objections cite pages 2–3, 17, 23, 28, 42, 50, 54, 70, 73, 103, 166, 236, 280 and 288 of « dialogorum libri », and the piece ends with two requests: the weight and size of the flasks with which Galileo weighed air, and his treatise on the force of percussion. The subjects — strength of large machines, the vacuum and suction pumps, the wheel of Aristotle, Archimedes' burning mirrors, drawn gold wire, gold strings, the beam as a lever, the isochronism of pendulums, inclined planes, projectiles — are those of the Discorsi of 1638; that identification is the reading's, the leaf saying only « dialogorum libri ».",
    ours:
      "The identification with the Discorsi, and the modern verdicts on the objections given in the modernised reading. The piece names no author and none is proposed; it is in the copy's hand. The name: the transcription reads « Santininum », the BnF record « Sanctininum »; the leaf should settle it. That the Genoese geometer is Antonio Santini is Favaro's index (Opere XX), applied here to the leaf's « D. Santininum » by this entry. That Galileo died in January 1642 is general knowledge, not the leaf's.",
    literature: [
      'BnF OAI record for btv1b90609195 and the Archives et manuscrits notice ark:/12148/cc43548k — read: the piece is catalogued by its incipit, at « Fol. 25 », with no reference to an edition. So the piece is known to the catalogue; the claim is only about its text and its use.',
      'Favaro, Le Opere di Galileo Galilei, Edizione Nazionale, vols. XVIII (correspondence 1639–1642), XIX (documents) and XX (supplement and indexes), archive.org OCR — searched for « Santini », « Sanctinin », « Academia Parisiensis », « Parisiensis », « lyncaeos », « Lutetiae », « precatur », « dialogorum libros »: the piece is not there. Vol. XVIII prints Mersenne\'s letter to Galileo of 1 May 1640 (p. 187), which already asks for the treatise on percussion; the index of vol. XX, under Mersenne and under Antonio Santini, lists nothing that answers to the 1643 piece.',
      'Mersenne, Cogitata physico-mathematica (1644) and Novarum observationum tomus III (1647), archive.org OCR — searched for « Santin », « Sanctin », « Genuens », « Academia Parisiensis »: nothing.',
      'Adam and Tannery, Œuvres de Descartes, tomes I–III, full text on French Wikisource, 22 September 2026 — searched for « Santin », « Academia Parisiensis »: nothing; French Wikisource search, 23 September, for « Academia Parisiensis » and « Santini Galilée 1643 »: nothing relevant.',
      'Crossref — surfaced, NOT read: Raphael, « Galileo\'s Discorsi and Mersenne\'s Nouvelles pensées », Nuncius 2008; Lewis, « Mersenne as Translator and Interpreter of the Works of Galileo », MLN 2012; Vergara Caffarelli, « Marin Mersenne… », in Galileo Galilei and Motion, 2009.',
      'NOT reached, and still the first place this fails: de Waard et al., Correspondance du P. Marin Mersenne, t. XII (1643). Only t. V is open on archive.org; t. V shows that de Waard used this manuscript (see fr-12357-copy-of-annotations), so t. XII may well print or cite the piece from it.',
    ],
    status: 'candidate',
    settle:
      'Open de Waard\'s Correspondance, tome XII, at July 1643. If the letter is printed there — from this manuscript or another — the entry becomes matched and the reading gains a collation; if it is not, the fifteen objections are unedited.',
  },
  {
    id: 'fr-12357-copy-of-annotations',
    cote: 'fr-12357',
    pages: 'views 8–52',
    kind: 'codicological',
    claim:
      "Français 12357 is a copy, in one anonymous hand, of Mersenne's marginal and flyleaf notes to his own Harmonie universelle, keyed page by page and treatise by treatise, with three passages that name « le P. Mersenne » in the third person and one that corrects him.",
    basis:
      "The title at the head of view 8 says the remarks are copied « ainsy qu'il les avoit escrites de sa main a la marge et aux feuillets blancs deuant et derriere dud. liure ». Each remark opens with a page of the book and a place on it (« p. 94 au commencemt », « p. 189. prop. XVme »), and the copy's running titles name thirteen treatises in the book's order. The third-person passages are on views 10 (« la voix du P. Mersenne »), 11 (« les experiences du pere Mersenne ») and 45 (three magic sums « selon le pere mersenne, mais il est faux »). The copy's own first person (« j'ay trouvé par la pompe Aeolipile ») is kept elsewhere.",
    ours:
      "The reading of the copy, and the observation that it is not uniformly in Mersenne's voice; the literature found here says nothing of the third-person passages. Nothing is attributed to the copyist or to an intermediate owner.",
    literature: [
      'de Waard, Correspondance du P. Marin Mersenne, t. V (1959), archive.org full text — read in the relevant passages. Notes to letter 422 (Mersenne to Peiresc, about 20 April 1635), pp. 138–140: de Waard quotes the note Mersenne wrote on p. 111 of the book of songs in his own copy, which he places at the Bibliothèque du Conservatoire des Arts et Métiers, and says in footnote 1, p. 139, that the copy of all these notes is Bibl. nat. f. fr. 12357, the passage being at fol. 10 recto; he also lists the long notes on pp. 111, 113, 131, 135, 144, 146, 152 and 154 of that book, which are the copy\'s remarks on views 20–24, and identifies the « gros volume manuscrit » of the same note (view 20) as Bibl. nat. f. fr. 24256, a table of the permutations of eight notes from the Minimes. Notes to letter 444 (Villiers to Mersenne, 10 June 1635), p. 236: he prints Mersenne\'s ink note on Le Maire\'s seven syllables from the Arts et Métiers copy and says in footnotes 2–3 that these notes are gathered, in copy, in f. fr. 12357, this one at fol. 13 recto (view 26). The statement that the volume copies the annotated exemplaire is therefore in print since 1959, with folio references.',
      'van der Miesen, « “Unbelievably hard work”: Marin Mersenne\'s Harmonie universelle at the printers », in Early Printed Music and Material Culture in Central and Western Europe (Routledge, 2021, open access), ch. 10 — read on OAPEN: Mersenne\'s own copy, full of alterations, is cited from Lesure\'s introduction to the 1963 facsimile, pp. v–viii; the chapter mentions no copy of the notes and calls for a study of the surviving annotated copies.',
      'Gominet-Brun, « Musique et physique dans l\'Harmonie universelle de Marin Mersenne (1636) », Mosaïque 18 (2022) — read: cites the CNRS edition, says nothing of the annotated copy or of this manuscript.',
      'Crossref, 22 September 2026 — surfaced, NOT read: Lenneberg\'s review of the 1963 edition (Lesure), Notes, DOI 10.2307/894839; Verchaly\'s review, Revue de musicologie 1964, DOI 10.2307/927541; « Appendix A », in Marin Mersenne and the Study of Harmony (2025), DOI 10.2307/jj.26844242.13; Fabbri, « Genesis of Mersenne\'s Harmonie universelle: the manuscript Livre de la nature des sons », Nuncius 2007, DOI 10.1163/221058707x00558 (surfaced 23 September).',
      'NOT read: Lesure\'s introduction to the 1963 facsimile of the Arts et Métiers copy. Archive.org holds vol. 1 of that facsimile (bwb_S0-EBU-560_1) only as a restricted lending item, and its text file answered HTTP 500.',
    ],
    status: 'matched',
    settle:
      "Nothing is needed for the identification. Two things remain for a person with the 1963 facsimile of the Arts et Métiers copy: collate a sample of the copy (views 20 and 26, which de Waard quotes from the autograph, are the first) to see whether the copy is complete and exact, and look at the places of the three third-person passages, which decide whether they are the copyist's or already in the exemplaire.",
  },
  {
    id: 'fr-12357-spiral-area-table',
    cote: 'fr-12357',
    pages: 'views 11–14',
    kind: 'mathematical',
    claim:
      'The unlabelled two-column table in the left margin of view 14 — 3|1, 15|8, 14|9, 45|32, 33|25, 91|72, 60|49, 153|128 — gives exactly 2n²/((n+1)(2n+1)) for n = 1 to 8, the ratio of the area of the spiral r = R(1 − (θ/Θ)ⁿ) to its sector. It is the answer, for the first eight degrees, to the general problem the facing remark poses on p. 98 of the book (Archimedes\' spiral n = 1, Galileo\'s n = 2).',
    basis:
      "View 14, marginal table, with the remark « p. 98 au commencemt »: « donner la regle generale pr trouuer la proportion du cercle BCX, à l'espace compris de la droite AB, et de ces helices AFB de quelque degré qu'elle puisse estre. la premiere helice est d'Archimede, et la seconde celle de Galilée pr les graues ». Views 11–12 prove the case n = 2, the 8/15, by inscribed and circumscribed sectors, and check the needed lemma on sums of squares for sixteen divisions in a marginal table whose every number is right (592008·15 = 8880120 > 8388608 > 7897080 = 526472·15).",
    ours:
      "The identification of the table — the transcription describes it without interpreting it, and the copy never refers to it — and the general formula, which Tannery and Henry had already given (see literature). Also ours: the proof of the lemma for all n (Σ(n²−k²)² from k=1 to n equals 8n⁵/15 − n⁴/2 − n/30), which the leaf says only one « will find true by looking for the demonstration ». The remark's own wording of the problem puts the powers on the wrong side (it would give 1/6 for Galileo's spiral); the table agrees with the 8/15 of p. 94, not with the wording. The copy ties the n = 2 spiral to Fermat (« l'helice descritte par mr fermat », view 12); nothing is claimed about who found the table.",
    literature: [
      'Mersenne, Cogitata physico-mathematica (Paris, 1644), Ballistica, Corollarium II « De linea helice a motu lapidis a terrae circumferentia ad eius centrum descripta », pp. 57–58 (running heads as the archive.org OCR of the Toronto copy reads them) — read: it prints the general problem in the words of the p. 98 remark, then « eight helices » with the same eight pairs as the leaf, the larger number for the circle, the smaller for the helix; then the beginning of the proof that the path is no circle (views 12–13), breaking off because the printer lacked the characters, the statement on the pole, the equator and the cone (view 13), and Fermat\'s 8 to 15.',
      'Tannery and Henry, Œuvres de Fermat, t. II (1894), pieces IIIa and IIIb under the letter of 3 June 1636, pp. 15–17, archive.org full text — read: they reprint that Cogitata passage and the Harmonie\'s Nouvelles observations, 1st obs., p. 2 (the « raison perpétuelle de 15 à 8 » of an unnamed geometer), and in footnote 2, p. 16, say that Mersenne\'s definition does not fit his numbers, that the numbers belong to the spirals (R − ρ)/R = (ω/Ω)ⁿ, and give for these the ratio 2n²/((n+1)(2n+1)). Both the table and the rule, and the inversion in the wording, are therefore in print. Their notes to letters I, 9 (p. 5) and III, 3–4 (pp. 12–13) tie the helix to Fermat and to Galileo\'s semicircle.',
      'Crossref, 22 September 2026 — surfaced, NOT read (paywalled): Koyré, A Documentary History of the Problem of Fall from Kepler to Newton (1955), ch. III, « Galileo, Mersenne, Fermat », DOI 10.70249/9798893984019-003.',
      'Adam and Tannery, Œuvres de Descartes, tomes I–III, Wikisource full text, 22 September 2026 — searched for « spirale », « hélice », « 8 à 15 »: only unrelated hits.',
    ],
    status: 'matched',
    settle:
      "Matched by the Cogitata of 1644 and by Tannery–Henry's note. One point is left that this entry does not claim: the leaf (view 13) carries the algebra in b, e, s of the non-circle proof that the Cogitata left unprinted; whether that part is printed anywhere — de Waard's Correspondance, t. V–VI, or the 1963 facsimile of the annotated copy — was not established.",
  },
  {
    id: 'fr-12357-multiperfect-readings',
    cote: 'fr-12357',
    pages: 'view 44',
    kind: 'codicological',
    claim:
      'Two numbers on view 44 as transcribed are not what the leaf means, and the literature fixes both: the last factor of the boxed product, read « 594323 », is 1594323 = 3¹³, which makes the product exactly 5-perfect (σ(P) = 5P, the 45th term of OEIS A046060); and the « quadruple » read « 508666803200 » is 518666803200, the third 5-perfect number. The rest of the page matches Descartes: the Latin rule for amicable numbers is his letter to Mersenne of 31 March 1638 nearly word for word, and most of the 3- and 4-perfect numbers are in his letters of 1638.',
    basis:
      'With the transcription\'s 594323 (= 61 · 9743) the product has σ(P)/P ≈ 3.33; the factor needed for σ(P) = 5P must have σ(x)/x = 2391484/1594323, and 2391484 = σ(3¹³). With 1594323 the product (65 digits) is P = 2³¹·3¹³·7⁴·11³·13·17·31·41·43·61·83·163·257·307·331·467·613·1093·2801·65537·547², it is not divisible by 5, and σ(5P) = 6·5P, the « quintuple » the box goes on to claim. 508666803200 has σ/n ≈ 2.51; 518666803200 is 5-perfect. The amicable text: « Si sumatur binarius… partes aliquotae dabunt alium numerum… Sic assumendo tres numeros, 2, 8 et 64 … 284: 220, 18416: 17296, 9437056: 9363584 » (view 44).',
    ours:
      'The two corrections, which rest on computation and on the OEIS list; both may be the copyist\'s slips rather than misreadings, and the leaf must decide. The matching to Descartes. Neither correction has been made in the transcription. The transcription marks one digit of 4\\uncertain{0}3031236608 as doubtful; the reading settles it as 0 by computation.',
    literature: [
      'Adam and Tannery, Œuvres de Descartes, tome II, full text on French Wikisource — read in the relevant passages: letter to Mersenne of 31 March 1638, p. 93–94, gives the same Latin rule and the same three pairs (« aliaque infinita possunt inueniri eodem modo »); p. 168, the 3-perfect 1476304896 « compose de 3, 11, 43, 127 & 8192 »; letter CXXX, 13 July 1638, pp. 250–251, the 4-perfect 30240, 32760, 23569920, 142990848, 66433720320, 403031236608 and the 5-perfect 14182439040.',
      'OEIS A046060 (5-perfect numbers), b-file read 22 September 2026: term 1 = 14182439040, term 3 = 518666803200, term 45 = the corrected product; 30823866178560 is also a term.',
      'Mersenne, Novarum observationum tomus III (1647), Reflexiones physico-mathematicae, c. p. 156 (archive.org OCR) — read, 23 September 2026: the sixth number whose aliquot parts are double, 51001180160, with the remark that there may be no other; the rule that a « double » not divisible by 3, multiplied by 3, gives a « triple », and likewise with 5; and counts of the multiply perfect numbers then found (34, 18, 10, 7, no septuple). The box of view 44 states the same rule.',
      'Adam and Tannery tomes I and III, Wikisource full text; Tannery–Henry, Œuvres de Fermat t. II; Mersenne\'s Cogitata (1644) and Novarum observationum (1647), archive.org OCR — searched for 2801, 65537, 299209, 1594323, 594323, 2147483648, 508666803200, 518666803200: nothing, so the 5-perfect product itself was not traced to a printed source.',
    ],
    status: 'matched',
    settle:
      'Look at view 44 at high magnification for a leading « 1 » before 594323 and for the second digit of 508666803200. If the leaf has them, correct the transcription; if not, the slips are the copy\'s and the modernised reading already says what the numbers must be.',
  },
  {
    id: 'fr-12357-fermat-square-april-1640',
    cote: 'fr-12357',
    pages: 'view 46',
    kind: 'historical',
    claim:
      'The copy cites « une lettre de mr fermat au pere mersenne du pr [ ] Apvril 1640 » for a bordered magic square of 14 (rows summing to 1379) from which two borders can be removed to leave a magic square of 10 (985) and two more to leave one of 6 (591). The square itself is not copied. The letter, its date and its square are in the Fermat literature.',
    basis:
      'View 46, first paragraph, continuing the catchword « voyez le quarré » of view 45. The three sums are right for concentric squares built from 1 to 196: k·197/2 for k = 14, 10, 6.',
    ours:
      'Only the check of the three sums. The transcription reads « du pr » as « premier » and leaves the underlined sign after it, at the gutter, unread (\\ill{}); the printed date agrees with « premier » and says nothing of that sign. Nothing is claimed about priority for bordered squares.',
    literature: [
      'Tannery and Henry, Œuvres de Fermat, t. II (1894), letter XXXVIII bis, Fermat to Mersenne, dated Sunday 1 April 1640, from p. 186, from the Varia of 1679, pp. 173–176 — read in the archive.org full text: in § 5 (pp. 188–189) Fermat answers Frenicle\'s challenge by sending a square of 14 from which two borders, then two more, can be removed, the remainders staying magic, and gives the sums 1379, 985 and 591. The editors print the square and note that it is published there for the first time. The leaf\'s date, its « premier », its square of 14 and its three sums all agree.',
      'Same volume, letter XXXVIII (Frenicle to Mersenne, March 1640), § 3, p. 183: the challenge itself, a square of 22 that stays magic when three, then two, then one border are removed, leaving 16, 12 and 10 — the specification of the square of 22 on view 45 of this volume. Letter XL (Fermat to Mersenne, June 1640), § 3, p. 196, with the square on the next page: Fermat sends only the inner square of 12 and promises the rest; the editors note that the letter so announced is missing. Compared in the OCR only: the numbers of Fermat\'s printed 12 (361–366, 338–345, 318–321…) do not match the inner 12 of view 45 (241, 450, 449, 448, 40, 41, 42…), so view 45 is not a copy of Fermat\'s June square as printed. Recorded for whoever takes up view 45; nothing is claimed here about whose it is.',
      'Adam and Tannery, Œuvres de Descartes, tomes I–III, Wikisource, 22 September 2026 — searched for « quarré magique » with 1379: nothing.',
      'NOT reached: de Waard, Correspondance du P. Marin Mersenne, t. IX (1640), which would give the letter from its manuscript source.',
    ],
    status: 'matched',
    settle:
      "Nothing is needed for the letter. The one open point is the unread underlined sign after « du pr » on view 46; the printed date cannot read it, only the leaf can.",
  },
  {
    id: 'fr-12357-dated-experiments',
    cote: 'fr-12357',
    pages: 'views 39 and 41',
    kind: 'historical',
    claim:
      "The copied remarks date two of Mersenne's experiments in the first person: arquebus ranges measured « le dernier jr de may 1636. sur la Foire a St. Clou » (view 39, the year doubtful), and « le 4e Juin 1638 j'ay trouvé que le plomb est a la vessie, coe 1890 a 1 » (view 41). Neither date was found in Mersenne's printed Latin works of 1644 and 1647 or in the other printed sources searched here.",
    basis:
      "View 39, remark on p. 42 of De l'utilité de l'harmonie, « au 3me advertissemt »: the date stands at the head of three measurements (vertical to horizontal range as 14 to 5, the ball's time of flight between 22 and 26 seconds, the great range on the Marne near Lagny about 330 toises). View 41, remark « Ibid. coroll. 8 » of the Nouvelles observations: the 1890 to 1 ratio also appears undated a few lines above (« ie trouve qu'il est seulemt 1890 fois plus pesant qu'elle »).",
    ours:
      'Nothing but the reading. The transcription marks 1636 as doubtful (\\uncertain{1636}, the first digit small and ill-formed); on view 41 a word after the 1638 date is under a blot (\\ill{}), not the date itself. This entry claims no date the leaf does not give. That the view 41 remark cites the « reflexions physicomathematiques … chap. 22 » (the title of a part of the Novarum observationum of 1647) suggests the notes were still being written late; that is an inference and dates nothing.',
    literature: [
      'Mersenne, Cogitata physico-mathematica (1644), archive.org OCR of the Toronto copy — searched for 1890, 1636, 1638, « Iunii », « Maii », « Clodoald », « Latiniac », « Matron », 330: nothing dated. In the Hydraulica pneumatica, prop. XXIII (page not fixed from the OCR), a carp\'s bladder is said to be at least 1800 times lighter than lead of the same size, undated and with 1800, not 1890.',
      'Mersenne, Novarum observationum tomus III (1647), archive.org OCR — searched for the same terms: nothing dated; the carp\'s bladder is compared with air, not with lead, in the Reflexiones physico-mathematicae, pp. 185–186.',
      'Tannery–Henry, Œuvres de Fermat, t. II, and de Waard, Correspondance, t. V (1635), archive.org full text — searched for « Clou », « Cloud », « Lagny », « vessie », 1890: nothing.',
      'French Wikisource search (Adam and Tannery among others), 23 September 2026, for « vessie plomb Mersenne », « arquebuse Lagny », « Sainct Clou arquebuse », « portée arquebuse 45 degrez Mersenne »: nothing relevant.',
      'Crossref — surfaced, NOT read: Meli, « The Role of Numerical Tables in Galileo and Mersenne », Perspectives on Science 2004, DOI 10.1162/106361404323119862.',
      'NOT reached: de Waard, Correspondance, tomes VI (1636–37) and VII (1638), where a date in a letter would most likely be; the printed Harmonie universelle, Traité de l\'utilité, p. 42, 3e advertissement (Gallica unreachable); the 1963 facsimile of the annotated copy, which would show whether the dates are Mersenne\'s own marginalia.',
    ],
    status: 'candidate',
    settle:
      "Search de Waard's Correspondance, tomes VI and VII, for May 1636 at Saint-Cloud and 4 June 1638, and read the Harmonie's Utilité, p. 42, for what the printed advertissement already says of the Lagny range. A printed date agreeing with the leaf makes the entry matched; a different one is worth recording.",
  },
  // fr-9115 — Français 9115 (Sophie Germain), /find-novelty, 23 September 2026, on
  // claude-opus-5-5, the model that wrote transcripts/fr-9115/fr-9115.modern.tex.
  // Search conditions: the web_search tool returned HTTP 403. What was read was
  // fetched directly: Laubenbacher and Pengelley 2010 (arXiv 0801.1809, full
  // text); Todhunter–Pearson, History of the Theory of Elasticity I (1886), the
  // archive.org OCR, Arts. 283–306 and 414–422; Germain's Recherches sur la
  // théorie des surfaces élastiques (1821), her Mémoire sur l'emploi de
  // l'épaisseur (1880) and Stupuy's Œuvres philosophiques (1896), all as archive.org
  // OCR; Crelle's Journal 7 (1831), archive.org OCR; Euler's 1779 memoir in the
  // Acta Petropolitana 1779 pars prior, archive.org OCR and page images of pp. 150
  // and 157. Refused and NOT read: N. Grun's thesis of 2022 on the three prize
  // memoirs (HAL, behind a bot check that was not attempted), Dahan Dalmédico 1987
  // (ScienceDirect, HTTP 403), Del Centina 2008 and Del Centina–Fiocca 2012
  // (Springer, script challenge), the Euler Archive (Cloudflare challenge).
  // Bucciarelli and Dworsky 1980 is not online and was not read.
  //
  // Re-check, 25 October 2026, on claude-opus-5-5. Web search was refused in
  // this session; bibliographic details were verified on Crossref and OpenAlex.
  // READ in full text: N. Grun, Le défi de Sophie Germain (thèse, Université de
  // Lorraine, 13 December 2022), from hal.univ-lorraine.fr/tel-04052603/document,
  // 412 pp., including annex D, her transcription of the three prize memoirs
  // from the Académie originals. Grun cites Français 9115 as « Germain 2013,
  // Papiers de Sophie Germain – Recueil de dissertations… », by page; at two
  // checked points her page is this edition's view plus two (her p. 14 is the
  // « Examen a priori » at view 12, her p. 266 the stylet question at view 264).
  // That offset is this pass's observation and is not applied beyond the points
  // checked. Also read: Dickson, History of the Theory of Numbers I (1919),
  // ch. VII, archive.org OCR; Gauss, Recherches arithmétiques (1807), art. 125,
  // archive.org OCR; Pengelley 2026 (arXiv 2605.15046) and Musielak 2019 (arXiv
  // 1904.03553), full text. Still NOT read: Del Centina 2008 (AHES 62(4),
  // 349–392), Del Centina and Fiocca 2012 (AHES 66(6), 585–700) and 2018
  // (pp. 147–166), Dahan Dalmédico 1987 (Historia Mathematica 14(4), 347–365;
  // HTTP 403), Bucciarelli and Dworsky 1980 (Reidel), Pengelley 2023 (AMS
  // CLRM 70), Boucard 2020 (HAL halshs-03195261, behind a bot check that was
  // not attempted).
  {
    id: 'fr-9115-manuscript-c-views',
    cote: 'fr-9115',
    pages: 'views 708–710 (ink 348 on v. 708, 349 on v. 710)',
    kind: 'codicological',
    claim:
      "Manuscript C, which Laubenbacher and Pengelley cite as Français 9115 « pp. 348r–349r », is at Gallica views 708 (348r), 709 (348v) and 710 (349r). The figures 348 and 349 at the top right of views 708 and 710 belong to an ink series that runs, one number per leaf, through the whole volume, and so they are the numbers those folios refer to. The sources searched cite the piece by folio only, never by view.",
    basis:
      "Batch 36 reads the ink series without a gap: 345 (v. 702), 346 (704), 347 (706), 348 (708), 349 (710), 350 (712). View 709 is the written verso of 348, and it continues the sentence of view 708; view 711, the back of 349, is blank. The three pages are one text in one steady hand, from « Théorème » to the extension of view 710. Across the volume the series runs from 1 (v. 2) to 372 (v. 748), with a « 55 bis » at view 113 and an unnumbered blank leaf at views 732–733; the catalogue gives 372 leaves.",
    ours:
      "The concordance, and the identification of the ink series with the folios Laubenbacher and Pengelley cite. The transcriptions write no \\folio{}, because the series is in ink and not in the pencil this project takes for the library's foliation. The count for the whole volume (374 leaves, if the 55 bis and the unnumbered blank both count) is not reconciled with the catalogue's 372.",
    literature: [
      'Laubenbacher and Pengelley, « Voici ce que j’ai trouvé »: Sophie Germain’s grand plan to prove Fermat’s Last Theorem, Historia Mathematica 37 (2010); arXiv 0801.1809 read in full. § 1.3 lists Manuscript C as « [26, pp. 348r–349r] », and reference [26] is « Papiers de Sophie Germain, MS. FR9115 ». They give no view.',
      'Del Centina 2008, Archive for History of Exact Sciences 62: NOT read (Springer script challenge). Laubenbacher and Pengelley, § 1.3, say he does not mention Manuscript C.',
      'NOT read: Pengelley, Number Theory Through the Eyes of Sophie Germain (AMS Classroom Resource Materials 70, 2023), found only as a Crossref record; the BnF notice for Français 9115.',
      'Grun 2022 (thesis, read in full, 25 October 2026) cites Français 9115 by page throughout and never mentions Manuscript C. Pengelley 2026, « Sophie Germain, mathématicienne extraordinaire » (arXiv 2605.15046), and Musielak 2019 (arXiv 1904.03553), both read: no folio or view for Manuscript C.',
    ],
    status: 'candidate',
    settle:
      'A person checks views 708 and 710 for a pencil foliation distinct from the ink series. If there is none, the series is the foliation cited, and the transcriptions can write \\folio{348} and \\folio{349}. Pengelley 2023 should be checked for a view-level citation.',
  },
  {
    id: 'fr-9115-manuscript-c-case-one',
    cote: 'fr-9115',
    pages: 'views 708–710',
    kind: 'mathematical',
    claim:
      "Laubenbacher and Pengelley find a relative-primality flaw at the start of Manuscript C's first proof. On their reading the proof may still hold in « Case 1 » (x, y, z prime to n), and they leave that question open. On the leaves the proof fails in Case 1 as well, at two further steps. First, it treats both signs of UV as divisible by N = pq(p² − q²), though only the sign fixed by the decomposition is (« l'un et l'autre signes », view 709). Second, the inequality chain that excludes the first branch of the final alternative closes only when x and y have the same sign and |y| > 3|x|. The theorem as written also omits x = y = z = 1. The reduction of z²ⁿ = x²ⁿ + y²ⁿ to it works only for odd n, although the statement says « pour toute valeur de n ».",
    basis:
      "View 708: « Nous supposerons comme a l'ordinaire, z, y et x premiers entr'eux », then the two parametrisations, the systems (1) and (2), and the divisibility of UV by pq(p² − q²). View 709: « Les valeurs de VU données par l'un et l'autre signes devront également satisfaire », then 32(v² − u²)uv against (x + y)², bounded through « on a z' > 4 », and the second branch closing on « x^n = x, y^n = y et enfin n = 1. Ce cas est donc le seul ». View 710: the extension to 2z^{2(n+2d)} and the reduction of Fermat's equation for even exponents. The transcription marks only two words \\uncertain{} in the three pages, both on view 710 (the exponent read « 8n » and the « 2 » of n + 2d). Neither lies under the steps this entry rests on.",
    ours:
      "The analysis is the modernised reading's: the justification of P = Uq ± Vp by Gaussian integers, the identity 2(y² − x²) − (x + y)² = (x + y)(y − 3x), the counterexample p = 3, q = 2 (x = −7, y = 17), the remark that z′ > 4 fails for z′ = 1, and the observation that for even n the cofactors are even. Its example n = 5, x = 1, y = 3 illustrates the relative-primality flaw that Laubenbacher and Pengelley had already named, and it is not claimed here. Nothing is claimed about whether the proof can be repaired. That both statements, corrected for the trivial solution, are true (Darmon and Merel 1997; Wiles 1995) is already said by Laubenbacher and Pengelley for the first.",
    literature: [
      'Laubenbacher and Pengelley 2010, §§ 6 and 7.4 (arXiv 0801.1809) — read. They put the flaw in relative primality « near the beginning ». They note it would still allow the proof for Case 1, and leave to others whether the proof is valid there. They state her claim as having no solutions « other than x = y = z ». On the Fermat reduction, they find it fine for Case 1 apart from its appeal to the first theorem.',
      'NOT read, and the first place this can fail: Pengelley 2023, Number Theory Through the Eyes of Sophie Germain (AMS), which may carry the Case 1 analysis the 2010 paper deferred. Also not read: Del Centina 2008 (by Laubenbacher and Pengelley’s account, it does not treat Manuscript C); Musielak, Prime Mystery (2020).',
    ],
    status: 'candidate',
    settle:
      'Read Pengelley 2023 on Manuscript C. If it identifies the two-signs step or the bound on |y|/|x|, the entry becomes matched. A person should also check the sentence on « l’un et l’autre signes » on view 709.',
  },
  {
    id: 'fr-9115-printed-counterparts',
    cote: 'fr-9115',
    pages: 'view 2 (flyleaf); views 3–41; 43–89; 620–626',
    kind: 'codicological',
    claim:
      "The flyleaf label « Manuscrits de mémoires imprimés » (view 2) holds for three pieces the modernised reading left unidentified. The « Mémoire sur la courbure des surfaces » (views 43–89) corresponds to the memoir Germain printed under that title in Crelle's Journal 7 (1831), pp. 1–29. The « Exposition des principes … » (views 3–41) shares its opening, and its dismissal of oblique sections, with the Avertissement and § I of her Recherches of 1821, but it is a different, longer text. The draft on cylindrical surfaces (views 620–626) reports bent-glass experiments of which the Recherches (Nos. 50–52) print a fuller series.",
    basis:
      "Recherches (1821), Avertissement, pp. v–vi: the same sentences as views 3–4 (« l'une … a pour appui un nom justement célèbre », « que le public éclairé les pèse », the « grand géomètre » of the theory of sound, « non pas certainement dans l'intention de concourir au prix extraordinaire »). Its § I is headed « Exposition des principes qui peuvent servir de base à la théorie des surfaces élastiques », where the manuscript has « qui servent de base ». The print lacks the manuscript's account of the 1816 prize and its « restriction », its N° 15 on loaded plates, and its closing « Un pareil prestige n'est pas de mon côté » (none of these found in the OCR). Crelle 7: the memoir carries « surface des distances », « ligne de distance », « distances moyennes » and a reference to Fourier, as the manuscript does.",
    ours:
      "The three identifications. The collation is by opening sentences, keywords and section titles. It is not line by line. Whether views 43–89 are the printer's copy of the 1831 memoir, and whether the Exposition precedes or follows the 1821 print, are not decided. The reading's own note that a curvature memoir was printed in 1831 was context, and it is now checked against the journal.",
    literature: [
      'Germain, Recherches sur la théorie des surfaces élastiques (Paris, 1821), archive.org TO0E039736_TO0324_PNI-1705_000000, OCR — read: the Avertissement, § I heading, and keyword searches of the whole.',
      'Crelle’s Journal für die reine und angewandte Mathematik 7 (1831), archive.org journalfrdierei27crelgoog, OCR — read: contents and the opening of « Mémoire sur la courbure des surfaces », pp. 1 ff.',
      'Todhunter–Pearson, History of the Theory of Elasticity I (1886), Arts. 283–306 — read. It describes the 1821 Recherches section by section and cites no manuscript.',
      'NOT read: Dahan Dalmédico, « Mécanique et théorie des surfaces : les travaux de Sophie Germain », Historia Mathematica 14 (1987), the likeliest place for a manuscript of the curvature memoir to be cited (ScienceDirect refused the request with HTTP 403). Also not read: Bucciarelli and Dworsky 1980.',
      'MATCHED, 25 October 2026 — N. Grun, Le défi de Sophie Germain : ses travaux sur les vibrations des surfaces élastiques, thèse, Université de Lorraine, 2022 (HAL tel-04052603), read in full. § 7.1, pp. 123–126: in « Germain 2013 » (Français 9115) she identifies a « manuscrit 1 », « Exposition des principes qui servent de base à la théorie des surfaces élastiques » (her pp. 5–13), and a « manuscrit 2 », « Examen a priori, de la nature des deux hypothèses… » (her pp. 14–43), compares both with the Avertissement and § I of the 1821 Recherches, and says the first page of the print is that of manuscrit 1 « à quelques mots près ». § 7.2.3, p. 152: « Un brouillon de cet « article 1831 » » — the Crelle curvature memoir — is in the volume (her pp. 40–44), with a curvature article at her pp. 45–55 and isolated pages 93, 95, 102, 116, 652 (n. 13). Ch. 6, p. 103: her pp. 622–628 are a four-page draft of §§ 14–15 of the 1815 prize memoir.',
    ],
    status: 'matched',
    settle:
      "Settled against Grun 2022: the three identifications are hers before they are this edition's. Two points stay open and are not findings. First, her pages for the 1831 draft (40–44) do not fit this edition's views by the offset of two that holds at her pp. 14 and 266, since views 38–42 are the end of the Exposition; her pp. 45–55 would be views 43–53, the « Observations préliminaires » and the opening of the « Mémoire sur la courbure ». Second, she reads views 620–626 (her pp. 622–628) as a draft of the 1815 memoir, where this entry compared them with Recherches Nos. 50–52. A collation of views 620–626 with § 14–15 of her transcription of the 1815 memoir (annex D) decides the second.",
  },
  {
    id: 'fr-9115-long-memoir-1813',
    cote: 'fr-9115',
    pages: 'views 398–592 (pages (1)–(165)); 593–618; 626; 38',
    kind: 'codicological',
    claim:
      "On internal evidence, the long memoir of views 398–592, paginated (1) to (165), with other states of its opening at views 593–618, is the memoir Germain sent to the concours that closed on 1 October 1813. Français 9115 would then hold a corrected fair copy of a text whose original the Académie des sciences keeps. The identification is an inference: no leaf names the memoir or dates it.",
    basis:
      "View 626: « suivant la théorie que j'ai developpée N.o 11 de mon memoire pour 1813 ». The claim it makes there, that the figure of the two diagonals is equivalent to two lines parallel to a side, is exactly the first value of ω in the long memoir's N° 11 (views 443–444). View 38 (the Exposition) refers the experiment on loaded plates to « (M. pour janvier 1814) », and the long memoir's § 6 (views 538–547) contains that experiment down to its ratio of ten to one. The 1821 preface describes the 1813 memoir as giving the equation and the edge conditions drawn from the hypothesis, and as ending on the comparison of theory with experiment. It also says she had argued, against the programme, that lines of rest are like the nodes of strings only where they satisfy the edge conditions. The long memoir has all four (§ 1; § 3, Nos. 7–9, views 414–438; Nos. 16 ff.). It opens with an epigraph from Bacon (view 398); prize pieces were anonymous and known by their epigraphs.",
    ours:
      "The identification, and the order of the three states of the opening (views 598 and 614–618 taken as the oldest), are the modernised reading's inferences, gathered here. That the Académie keeps the original is taken from Grun's abstract. The epigraph of the Académie original was not seen.",
    literature: [
      'Recherches (1821), Avertissement, p. vi — read (archive.org OCR): the description of the 1813 memoir summarised above.',
      'Todhunter–Pearson I, Arts. 283–284 — read: it quotes the same preface and records the honourable mention of the 1813 memoir, and names no manuscript.',
      'First pass: Grun 2022 not read (bot check on theses.hal.science). Also not read: Bucciarelli and Dworsky 1980, whose account of the 1813 memoir rests on the same archive.',
      "MATCHED, 25 October 2026 — Grun 2022, read in full from hal.univ-lorraine.fr/tel-04052603/document. Ch. 5, § 5.1.1, p. 75 and n. 3: « Il existe plusieurs brouillons du « mémoire 1813 » » in the Papiers (Français 9115), « entre les pages 398 et 615 »; p. 76: successive drafts, « La dernière version est pratiquement la version finale », the main difference being the section on the hemispherical bell. Annex D, p. 256, her transcription of the Académie original « reçu le 21 septembre 1813 »: the same Bacon epigraph, Novum Organum I, XCII, « tom. I p. 298, edit. in f.o London 1740 », as view 398 and the state of views 593 ff.",
    ],
    status: 'matched',
    settle:
      "Settled: Grun identifies these leaves as drafts of the 1813 memoir before this edition did. What is left is this edition's own and is not a finding: the view-level boundaries (her pages 398–615 are views 396–613 if the offset of two observed at her pp. 14 and 266 holds here) and the order of the three states of the opening. Grun's ch. 5 compares the drafts with the original and is where that order should be checked.",
  },
  {
    id: 'fr-9115-unprinted-experiments',
    cote: 'fr-9115',
    pages: 'views 416, 463–464, 538–547, 585–590',
    kind: 'codicological',
    claim:
      "The long memoir reports four experiments, with their measurements, that are not in Germain's printed Recherches of 1821 nor in Todhunter–Pearson's account of her work. A square glass plate showing the figure of the two diagonals kept, she says, « le même » sound and figure after a quarter was cut away (views 463–464). Plates loaded along their edges with wax, and a loaded lamina, are reported with weights, notes and nodal distances (views 538–547; the slip of view 416 corrects the calculation). Glass rings of 83 mm, 9 and 20 mm wide, and a plate pierced by an 11 mm hole are reported with their figures and notes (views 585–590).",
    basis:
      "Views 463–464: « j'ai fait couper la partie B C D E, c'est adire le quart de la plaque », then « Le son est resté le même que sur la plaque complette ». Views 539–546: a plate of 106 mm weighing 1 once 18 grains; doses of 1 gros 2 grains; the nodal line at 45 and 58 mm against 46½ and 59½ computed; ré 1 with two opposite sides loaded. A lamina of 20 cm × 23 mm has its transverse lines at 12, 121 and 61 mm once loaded. Views 585–590: rings giving si 1, mi 2 and fa♯3 for three, four and six nodes; the plate and the pierced plate giving ut♯2 and mi 3 for four and six diameters. The transcription marks as doubtful « on sait » and a « m. » at view 464, the « 2 » of the transverse lines (546), the octave figure of fa♯3 (585), and « deux nœuds » where « quatre » is expected (589). It also records « 1 once 2 gros » of wax at view 540 against « 1 gros 2 grains » at 541–542.",
    ours:
      "The modern comparisons are the reading's. A Ritz computation in Kirchhoff's theory (ν = 0.25–0.33) puts the cut plate a little more than a major tone lower, about 213 cents, where she heard the same sound; the leaves carry neither her figure A nor a measurement to judge by. The wax equivalence holds to first order. The ring's 4-to-6-node ratio of 9/4 is far from Hoppe's law (about 2.8). The pierced plate's 1500 cents is close to Kirchhoff's 1458. Nothing here claims the experiments were never reported: if the long memoir is her 1813 prize piece (fr-9115-long-memoir-1813), they are in the Académie original.",
    literature: [
      'Recherches (1821), archive.org OCR — searched for « cire », « couper », « quart », « anneau de verre », « corps mou », « prolong »: none of these experiments. Its glass experiments are on laminas of uneven thickness and on bent plates (Nos. 50–52).',
      'Germain, Mémoire sur l’emploi de l’épaisseur (1880), archive.org OCR — searched for « cire »: nothing.',
      'Todhunter–Pearson I, Arts. 283–306 — read: Art. 299 notes only that her sounds came out graver than theory.',
      'NOT read: Bucciarelli and Dworsky 1980.',
      "MATCHED, 25 October 2026 — Grun 2022, read in full. Her transcription of the Académie original of the 1813 memoir (annex D) has all four: the quarter of the square plate cut away after forming Chladni's fig. 64, « le son est resté le même que sur la plaque entière » (pp. 289–290; the cut part is lettered « ACBE » there); the plate of « un décimètre 6 millimètres » weighing « 1 once 18 grains » loaded with « cire verte collante », with nodal lines at 45 and 58 mm (pp. 322–325); the glass lamina of 20 cm × 23 mm with lines at 12 and 121 mm, « dix fois plus étendu » (p. 325); the glass rings of 83 mm, 9 and 20 mm wide, si 1, mi 2, fa♯ 3, and the plate and ring differing by « un espace circulaire vide, de 11 millimètres », ut♯2 and mi 3 (pp. 341–343). Ch. 5, § 5.1.2, pp. 81–83, discusses the wax experiments as « de nouvelles expériences ».",
    ],
    status: 'matched',
    settle:
      "Settled: the experiments are printed, in Grun's transcription of the 1813 original, and the leaves are a second witness. Two of the doubts this entry flagged are answered by the original as Grun reads it: it too has « 1 once 2 gras » on first loading and « 1 gras 2 grains » for the doses after, and it too has « deux nœuds » for the second figure of the 20 mm ring (pp. 342–343). A person should still read views 540 and 589 against the leaf.",
  },
  {
    id: 'fr-9115-euler-47-critique',
    cote: 'fr-9115',
    pages: 'views 208–389 (three states: 210–216, 218–316, 320–389)',
    kind: 'mathematical',
    claim:
      "Français 9115 holds, in three states, a critique of §§ 47–51 of Euler's 1779 memoir on elastic laminae. It rejects Euler's second solution for a lamina supported at both ends and at its middle. The rejection is wrong. Euler's second family is the set of modes symmetric about the middle, which load the support. The critique rests on an assumption that its first state writes out once: that the support's effect is « purement exclutif » (view 214), that is, that the support exerts no force. The critique itself is in the literature (Grun 2022, pp. 43–47); what the sources searched do not say is that its rejection of Euler is mistaken, or why.",
    basis:
      "View 214: the effect of the supports « est consideré comme purement exclutif », and cannot produce motions « inconciliables avec l'état des extrèmités ». View 322 (§ 1): the second solution « sort de l'état de la question », since the modes of the supported lamina require sin ω = 0. View 332 (§ 6): « afin d'être autorisée a conclure qu'Euler a été induit en erreur ». Views 369–371 (§ 20): « je n'ose admettre une opinion si contraire à celle d'Euler, sans la soumettre à un examen plus approfondi ». Euler's § 8, in the copy (view 152), introduces the force F of a stylet about which the rod stays mobile. The 1821 Recherches (p. 78) states the critique's premise as an observation: on a straight lamina, a support placed at a point that belongs to none of the theory's nodal figures gives no sound.",
    ours:
      "The verdict is the modernised reading's, checked against 8 × 8 determinants of Euler's conditions (λ = ½, ⅓, 0.3, 1/√2, 0.05, 0.01). What the critique gets right is the leaves' own: the « sympathiques » rest points at rational positions of the support, the expansions of sin nθ, the symmetric form of the frequency equation, and the rarity of modes with zero slope at the support. The hands of the fair copy (views 320–389) are attributed differently by the transcriptions. The text is in the feminine first person (« autorisée », view 332).",
    literature: [
      'Euler, Investigatio motuum quibus laminae et virgae elasticae contremiscunt, Acta Acad. Sci. Petropolitanae 1779 pars prior, pp. 103–161 — pp. 150 and 157 read on archive.org page images (actaacademiaesci79impe). At § 46 Euler says he treats only this one case of an intermediate support, to show the method.',
      'Germain, Recherches (1821), archive.org OCR — read at p. 78; searched for « stilet », « stylet », « n° 47 »: no critique of Euler’s § 47.',
      'Todhunter–Pearson I, Arts. 283–306 (Germain) — read: no mention.',
      'Grun 2022, ch. 4, § 4.1.1, pp. 43–47 — read, 25 October 2026. She describes the critique from « Germain 2013 » (Français 9115), her pp. 220–396: Germain « pense que la deuxième solution donnée par Euler ne convient pas », supposing « que la lame ne vibre pas », and takes up the general case of any λ (her pp. 230–246); she then rejects the second solution again for free ends (pp. 248–264), asks the question of p. 266, and reduces Euler’s six cases to four (p. 306). Grun calls these leaves a draft and a phase of apprenticeship, and connects them with Legendre’s letters of 19 and 28 January 1811 (her annex B). She reports the rejection without assessing it.',
      'NOT read: Bucciarelli and Dworsky 1980; Truesdell, The Rational Mechanics of Flexible or Elastic Bodies 1638–1788 (Euler, Opera omnia II 11.2, 1960), whose account of E526 is the likeliest to mention later criticism.',
    ],
    status: 'candidate',
    settle:
      'The existence of the critique is matched by Grun 2022; the entry now stands on its verdict alone. Look in Bucciarelli and Dworsky for an assessment of the critique, and in Truesdell 1960 for a discussion of § 47 that mentions her. An account that calls her rejection of the second solution mistaken makes the entry matched.',
  },
  {
    id: 'fr-9115-free-lamina-stylet-equation',
    cote: 'fr-9115',
    pages: 'view 342 (§ 8; draft view 254); views 348, 358 (§§ 12, 16)',
    kind: 'mathematical',
    claim:
      "The same critique derives, by eliminating the eight coefficients from Euler's conditions, the exact frequency equation of a lamina free at both ends and held by a point support anywhere along it. In modern form it is C₊(μω)P(λω) + C₊(λω)P(μω) = 0, with P(t) = cosh t sin t − sinh t cos t and C₊(t) = 1 + cosh t cos t. Euler's 1779 memoir does not treat this case. Its form for clamped ends (§ 12, and the table of § 16) is not equivalent to the exact equation except at λ = ½. No priority is claimed: the leaf is undated.",
    basis:
      "View 342 writes the equation with exponentials as a sum of two products, the second obtained by exchanging λ and 1 − λ; it is four times the form above. Its roots are 3.7502, 7.8532, 9.3882, 14.1372 for λ = ½ and 4.4831, 6.5842, 10.5736, 13.8915 for λ = 0.3, as the 8 × 8 determinant gives, and its two values of α/α′ are also right. For supported ends, and for one end clamped and the other supported, the § 16 forms are exact. For clamped ends, the leaf's form gives 6.3138 at λ = 0.3 against 6.3015. The transcription marks the leading « 4 » of the brackets as written over another figure at view 340, and as doubtful at views 250 and 252 of the draft; the calculation requires 4.",
    ours:
      "The notation P, C±, the check against determinants, the reading of each term as the rotational stiffness of one portion, and the diagnosis of the clamped-end form (her two terms divided by different factors) are the reading's. The elimination and the equation are the leaf's.",
    literature: [
      'Euler 1779, Acta Petropolitana 1779 pars prior, p. 150 (§§ 46–47) — read on the page image: only the lamina with supported ends and one intermediate support is treated.',
      'Recherches (1821) and Todhunter–Pearson I, Arts. 283–306 — read: neither gives this equation or mentions the problem.',
      'NOT searched: when the frequency equation of a free–free beam on one intermediate point support first appears in print (Rayleigh, Theory of Sound, and the later literature on continuous beams). This entry claims only that the literature on Germain searched here does not record that her leaves contain it.',
      'Grun 2022, ch. 4, pp. 45–46 — read, 25 October 2026. She summarises the free-ends part of the critique (her pp. 248–266, that is the draft around view 254) by its conclusion, that only with the stylet at the middle can the lamina be treated as two laminae each supported at the stylet. That conclusion is the leaf’s own (view 258, « le cas ou le stilet est appuié au milieu … est le seul »). She gives no frequency equation for a support at an arbitrary point and does not mention the elimination.',
    ],
    status: 'candidate',
    settle:
      'Read Bucciarelli and Dworsky for any account of this part of the critique (Grun 2022 has been read and does not give the equation); separately, find the earliest printed statement of the equation, which bears on how the leaf is described but not on the entry.',
  },
  {
    id: 'fr-9115-euler-1779-printed-slips',
    cote: 'fr-9115',
    pages: 'views 178–179 (§ 32), 190–192 (§ 46), 200–202 (§§ 50–51); critique views 377–379',
    kind: 'mathematical',
    claim:
      "Three slips that the modernised reading finds in the Latin copy of Euler's 1779 memoir are Euler's own, in the printed Acta, and not the copyist's. § 32 gives 106°45′ for the first root of the free–clamped case, whose value is 107°26′. § 46 gives c = ¾ AB for a circular section, where the equivalent side is (√3/2) AB. § 50 gives γ′ = −γ, with y = −C sin(…) sin uω on the second portion, for the supported lamina with a stylet at its middle; this puts an angle at the stylet, where continuity requires γ′ = γ. Germain's critique (§ 23, views 377–379) remarks on the § 50 sign and puts it down to a convention on the ordinate. The copy departs from the print at § 51: it has « quinto » where the print has « cum casu superiore quarto ».",
    basis:
      "Printed p. 157 (page image): « α′ = 0, β′ = 0, γ′ = (e^ω − 1)(1 − e^ω), et δ′ = 0 … praeterea est γ′ = −γ », then y = C sin(…) sin uω for EL and y = −C sin(…) sin uω for LF, « vbi est u = s/a ». Printed p. 150: « erit c = ¾ A B ». Printed § 32 (OCR): φ = 16°45′ and ω = 90° + 16°45′ = 106°45′. In the critique, view 379 reads « le changement de signe est attribué au coëfficient γ′, au lieu » of belonging to the ordinate that is taken on the other side of the axis. There the transcription marks « ordonnée qui » \\uncertain{}.",
    ours:
      "The three corrections are computations of the modernised reading: the root found by bisection, radii of gyration equated, and the eight equations checked with (γ, γ′) = (1, 1). This pass attributed the slips to the print by reading the archive.org scans. Germain's § 23 is not presented as having found the error: she explains the sign as a convention and does not call it wrong.",
    literature: [
      'Acta Academiae Scientiarum Imperialis Petropolitanae pro anno 1779, pars prior (archive.org actaacademiaesci79impe) — page images of pp. 150 and 157 read; § 32 read in the OCR.',
      'Euler Archive, E526 — NOT read: the site answered with a Cloudflare challenge that was not attempted.',
      'NOT searched: the editors’ notes to E526 in Euler’s Opera omnia II 10–11 and Truesdell 1960 (Opera omnia II 11.2), the first places where these slips may already be recorded.',
    ],
    status: 'candidate',
    settle:
      'Open Opera omnia II 11 (E526) and Truesdell 1960 at § 50. If the editors correct γ′ = −γ, and c = ¾ AB, the entry becomes matched; the copy’s « quinto » for « quarto » remains the copyist’s either way.',
  },
  {
    id: 'fr-9115-heat-leaves',
    cote: 'fr-9115',
    pages: 'views 549, 630–701, 712–716',
    kind: 'codicological',
    claim:
      "About forty pages of Français 9115 treat the propagation of heat in a sphere, a cone and a cylinder « échauffés d'une manière entièrement arbitraire ». They are in the rapid working hand that the transcriptions take for Germain's. They set Fourier's solutions in spherical, cone and cylindrical coordinates, give a series solution for the cylinder in every angular order, and describe the final cooling state by comparison with Fourier's ring. None of the sources searched records that Germain worked on heat conduction.",
    basis:
      "Titles on the leaves: « Équation du mouvement varié de la chaleur dans une sphère solide échauffée d'une manière entièrement arbitraire » (views 652–670), the same for the cylinder in draft and copy (views 672–695), and « Équations du mouvement de la chaleur dans la sphère, le cône et le cylindre solides … » (view 696). They cite Fourier's Théorie by pages (110, 141, 277, 348) and articles (104, 111, 119, 120, 245, 306–308), and name Laplace and Poisson. View 712 says of the cylinder equation that it is « celle que M. Poisson a donnée en considérant le cas général ». A draft of the cylinder's article 3 is bound inside the long memoir on plates (view 549). The transcriptions of batches 34–35 compare letter forms with those « ailleurs dans sa main ».",
    ours:
      "The modern names (Bessel functions, spherical harmonics), the finding that the « cas très remarquable » cot θ sin φ is singular on the axis, and the dating after 1822 (from the citations of Fourier's Théorie) are the reading's. No mathematical novelty is claimed: the leaves themselves credit Poisson with the general cylinder. The attribution of the hand is the transcriptions', and it has not been checked against a dated autograph.",
    literature: [
      'Laubenbacher and Pengelley 2010 — full text searched for « heat », « chaleur », « 9115 »: only Manuscript C.',
      'Todhunter–Pearson I, Arts. 283–306 — read: elasticity only.',
      'Germain, Mémoire sur l’emploi de l’épaisseur (1880), whose preface prints Fourier’s letters to her of 1820 and 1824 — OCR searched: no « chaleur ». Stupuy, Œuvres philosophiques de Sophie Germain (1896) — OCR searched: one unrelated « chaleur ».',
      'NOT read: Bucciarelli and Dworsky 1980; Del Centina and Fiocca 2018, On the Correspondence of Sophie Germain (where an exchange with Fourier on heat would show); Musielak 2020.',
      "MATCHED, 25 October 2026 — Grun 2022, read in full. § 7.2.3, p. 154: the Papiers (Français 9115) « figurent des pages indiquant son intérêt pour la théorie de la chaleur »; undated, unnumbered, disordered pages, with incomplete calculations, where she reads Fourier and states a relation between elasticity and heat, « Mais elle n'ira pas plus loin, elle ne publiera rien sur la théorie de la chaleur »; Grun puts them « aux alentours de l'année 1831 » from their content. Also ch. 2, p. 11: the drafts show « qu'elle n'a pas uniquement étudié la théorie de l'élasticité », with research in mathematical physics never published. Grun gives no page numbers for the heat leaves.",
    ],
    status: 'matched',
    settle:
      "Settled: Grun records that the volume holds Germain's unpublished work on heat. What remains is this edition's own description and is not a finding: the forty pages located at views 549, 630–701 and 712–716, the three bodies and the fair copy of the cylinder, where Grun describes the pages as tentative and gives no views. Grun's dating (about 1831) and this reading's (after 1822, from the citations of Fourier's Théorie) are both inferred and neither is asserted here.",
  },
  {
    id: 'fr-9115-fermat-primes-residues',
    cote: 'fr-9115',
    pages: 'views 704–730 (esp. 720, 729, 730)',
    kind: 'mathematical',
    claim:
      "The undated notes on quadratic residues bound around Manuscript C contain, on a leaf headed « Nombres premiers de la forme 2^{2^i}+1 » (view 730), the statement that 3 and 7 are non-residues, and therefore primitive roots, of every larger Fermat prime; this is true for Fermat primes of 5 and above. The same leaf claims that smaller Fermat primes are non-residues of larger ones, corrects itself between the lines with « cela est faux », and the claim is indeed false from 17 on. The facing leaf (view 729) proves that 3 is a primitive root of every prime 12n + 5 for which 3n + 1 is prime. The notes comment on an « auteur » named once as Gauss (view 720, N° 125). Laubenbacher and Pengelley do not treat these leaves. No priority is claimed: the leaves are undated, and both results were in print by 1832 (Stern 1830 for primes 12n + 5; Richelot 1832 for Fermat primes, whose non-residues are all primitive roots). The claim is only that the literature on Germain does not record that her leaves contain them.",
    basis:
      "View 730: the heading; « les nombres premiers plus petits et de même forme sont non residus et par conséquent racines primitives »; the interlinear « cela est faux parcequ'il suffit que 2^{2^{i+δ}−2^i m}+1 ≡ x² »; and « 2³−1 = 7 sont non residus (mod 2^{2^i}+1) c'est cequej'avois deja trouvé d'une autre maniere ». View 729: « 3 est racine primitive », with the examples 29 and 53 and 77 and 93 struck out. View 720: « En examinant la manière dont Gauss démontre (N.o 125) ». The transcription's \\ill{} marks in this range fall on struck lines of view 729. Those of view 720 are on a second « 4n+1 », read with doubt, and on two illegible words. None lies under the statements quoted.",
    ours:
      "The verifications are the reading's: F_k ≡ 2 (mod F_j), so (F_j/F_k) = (2/F_j), which is −1 for 3 and 5 and +1 from 17 on; 7 checked for 5, 17, 257, 65537; the 12n + 5 result checked for the 97 primes below 20 000. The reading also finds a false extension on view 720 (−5, −17 and −21 are residues of every smaller prime 4k + 3 that does not divide them). The transcription puts the hand of these notes as her rapid working hand.",
    literature: [
      'Laubenbacher and Pengelley 2010 — read: Français 9115 is cited only for Manuscript C; they say 150–200 pages of her number-theory manuscripts remain unassessed.',
      'NOT read: Del Centina 2008 (AHES 62(4), 349–392; Springer challenge); Pengelley 2023 (AMS CLRM 70), whose ch. 7, « Primitive roots », pp. 99–123, is known only from its Crossref record and is the first place this entry can fail.',
      'Dickson, History of the Theory of Numbers I (1919), ch. VII, pp. 184–185 — read in the archive.org OCR (historyoftheoryo01dick). It reports M. A. Stern, Journal für Math. 6 (1830), 147–153: « If p = 4q+1 and q = 3n+1 are primes, 3 and −3 are primitive roots of p », which is the result of view 729 (p = 12n + 5); and F. J. Richelot, Journal für Math. 9 (1832), p. 5: if p = 2^m + 1 is prime, every quadratic non-residue, in particular 3, is a primitive root. Neither original was read. Dickson does not mention Germain here.',
      'Gauss, Recherches arithmétiques (tr. Poullet-Delisle, 1807), art. 125 — read in the archive.org OCR (recherchesarithm00gaus): the theorem that every number other than a positive square is a non-residue of some primes, proved there for primes 4n + 1. This is the article view 720 names and the case the slip of view 722 says « l\'auteur se borne a démontrer ».',
      'Grun 2022, ch. 2, p. 11 — read: among the contents of Français 9115 she lists « un papier sur les nombres premiers de la forme 2^{2^i} + 1 écrit par Germain ». She says no more of it. So the existence of the leaf of view 730 is recorded; its content is not, in what was read.',
    ],
    status: 'candidate',
    settle:
      'Check Pengelley 2023, ch. 7, and Del Centina 2008 for these leaves. If either treats the leaf of view 730 or the 12n + 5 proof of view 729, the entry is matched.',
  },
  {
    id: 'fr-9115-legendre-imprint-crelle-note',
    cote: 'fr-9115',
    pages: 'views 115–134',
    kind: 'codicological',
    claim:
      "The printed memoir of Legendre bound at views 115–134 (« Lu à l'Académie, le 11 octobre 1830 », on 4(xⁿ − 1) = (x − 1)(Y² ± nZ²)) treats the question of Germain's last printed note, « Note sur la manière dont se composent les valeurs de y et z … », Crelle's Journal 7 (1831), pp. 201–203. Both work out the signs of the coefficients of Y and Z according to the form of n, and their first coefficients by residue classes of n. Her note cites Legendre's Théorie des nombres (1830, T. 2, No. 513) and not this memoir. No source searched names this memoir among her papers (Grun 2022 says only that the volume holds memoirs of Legendre), or connects the two.",
    basis:
      "Imprint, pp. 11–13 (views 126–128): the symmetry or antisymmetry of Y and Z for n = 4i ± 1. Pp. 14–19 (views 129–134): A₁ to A₄ for n = 24λ ± 1, ± 5, ± 13, ± 17 and sub-forms 120μ + r. Germain's note, p. 201: the parity of the number of terms of 2(x − 1)^{(p−1)/2} decides whether paired coefficients have equal or opposite signs for 4k + 3 and 4k + 1. P. 202 gives the leading coefficients of y and z for p of the forms 8k + 1, 8k + 3, 8k + 5, 8k + 7.",
    ours:
      "The juxtaposition only. Whether the imprint was hers, and whether her note was written before or after she had it, are not claimed; the two sets of formulas have not been collated coefficient by coefficient.",
    literature: [
      'Crelle’s Journal 7 (1831), archive.org journalfrdierei27crelgoog, OCR — read: contents entry 22 and pp. 201–202.',
      'Laubenbacher and Pengelley 2010 — searched: no mention of the 1831 note.',
      'NOT read: Del Centina 2008, which surveys her number-theoretic work and may discuss the Crelle note; Pengelley 2023.',
      'Grun 2022, ch. 2, p. 11 — read: she says the volume holds « des mémoires de Legendre, Lagrange, D’Alembert, Euler », without naming this one; her thesis treats elasticity and does not discuss the 1831 Crelle note.',
    ],
    status: 'candidate',
    settle:
      'Read Del Centina 2008 and Pengelley 2023 on the 1831 note. Then collate her coefficients for 8k ± 1, 8k ± 3 with the imprint’s A₁–A₄ for the same n; agreement or disagreement is itself worth recording.',
  },
  // fr-9118 — Français 9118 (Sophie Germain's correspondence), /find-novelty,
  // 25 October 2026: pass on Opus 5.5 (claude-opus-5-5) over a reading written
  // on Opus 5; same-model rule waived by Michel on 25 October 2026. Web search
  // was refused in this session. READ, as archive.org OCR unless stated:
  // Stupuy, Œuvres philosophiques de Sophie Germain (1896; oeuvresphilosoph00germ),
  // Pensées diverses and Correspondance; C. Henry, Revue philosophique 8 (1879),
  // 619–641 (revuephilosophiq08pariuoft); Œuvres de Fermat IV (1912), Compléments
  // XVI, pp. 208–209, reprinting C. Henry, « Sur divers points de la théorie des
  // nombres », AFAS 1880 (oeuvresdefermat04ferm); Dickson, History of the Theory
  // of Numbers I, p. 382, and II, ch. VI pp. 233–234 and p. 732
  // (historyoftheoryo01dick, historyoftheoryo02dickuoft); Gauss, Recherches
  // arithmétiques (1807), art. 243 (recherchesarithm00gaus); Grun 2022 (HAL
  // tel-04052603, full text), annex B; Laubenbacher and Pengelley 2010 (arXiv
  // 0801.1809v3, full text). NOT read: Del Centina 2008; Del Centina and Fiocca
  // 2012 (AHES 66(6), 585–700, the edition of the Germain–Gauss correspondence)
  // and 2018; Bucciarelli and Dworsky 1980; Stupuy's first edition (1879);
  // Boncompagni, Cinq lettres de Sophie Germain à C.-F. Gauss (1880).
  {
    id: 'fr-9118-p4-plus-4-identity',
    cote: 'fr-9118',
    pages: 'view 91 (f. 85; « p. 84 » in Henry 1880 and Dickson)',
    kind: 'historical',
    claim:
      "Dickson (History I, p. 382) credits Sophie Germain with the factorisation p⁴ + 4q⁴ = (p² + 2pq + 2q²)(p² − 2pq + 2q²), now called her identity, and cites Français 9118 « p. 84 » through Henry 1880. Henry quotes from that leaf only the statement « Aucun nombre de la forme p⁴ + 4 excepté 5 n'est un nombre premier », and supplies the factorisation himself (« Or on a … »). The leaf, as transcribed here, proves the statement another way, by two representations as a sum of two squares. On the evidence read, the attribution of the factorisation to her rests on Dickson's reading of Henry, not on the leaf. The literature searched does not say so.",
    basis:
      "The leaf (f. 85, view 91, headed « p. 217 »): « Aucun nombre de la forme p⁴ + 4 excepté 5 n'est un nombre premier car p⁴ + 4 = (p² − 2)² + 4p² et par conséquent ces nombres sont, de plusieurs manières la somme de deux quarrés », then the exception 5 = 1 + 4. The facing note (f. 87, view 93, « p. 220 ») has p⁴ + q⁴ = (p² − q²)² + 2(pq)² = (p² + q²)² − 2(pq)², again without a factorisation. Henry, as reprinted in Œuvres de Fermat IV, p. 209: « On trouve, dans un manuscrit de Sophie Germain (n° 9118 du fonds français de la Bibliothèque Nationale, p. 84) la proposition suivante », the statement quoted, then « Or on a p⁴ + 4 = (p² + 2)² − 4p² = (p² + 2 + 2p)(p² + 2 − 2p) », and the general p⁴ + 4q⁴. Dickson I, p. 382 and its note: « Sophie Germain noted that p⁴ + 4q⁴ has the factors p² ± 2pq + 2q² [Euler] », citing « Manuscript 9118 … p. 84. Cf. C. Henry, Assoc. franç. avanc. sc., 1880, 205; Oeuvres de Fermat, 4, 1912, 208 ». The transcription marks nothing doubtful under the statement or the identity of f. 85; one word runs off the frame (« somm[e] »).",
    ours:
      "The comparison of the three texts, and the remark that Henry's « p. 84 » falls on the leaf the BnF pencil now numbers 85 (f. 84 is the first draft of the centre of gravity of the triangle, on the same view). That the factorisation is not on ff. 84–87 rests on this edition's transcription, unchecked against the view by a person. Nothing is claimed about whether she knew the factorisation: other leaves of hers, or her letters, may carry it. The modernised reading's own analysis (the two pairs coincide for p = 1 and p = 2) is not part of the claim.",
    literature: [
      'Del Centina and Fiocca 2012, « The correspondence between Sophie Germain and Carl Friedrich Gauss », AHES 66, 585–700 (doi:10.1007/s00407-012-0105-x) — read 26 November 2026 (PDF supplied by the user; full-text search, formulas poorly extracted): no p⁴ + 4 identity found. Del Centina 2008 (AHES 62, read in full) does not have it either.',
      "Œuvres de Fermat IV (1912), Compléments, XVI, pp. 208–209 — read (archive.org OCR, oeuvresdefermat04ferm): Henry, « Sur divers points de la théorie des nombres », AFAS 1880. The factorisation follows « Or on a » and is not attributed to Germain. Henry's AFAS original (1880, p. 205) was NOT read.",
      "Dickson, History of the Theory of Numbers I (1919), p. 382 and its note — read (archive.org OCR): attributes the factorisation to her, on the strength of the two references above.",
      "Laubenbacher and Pengelley 2010 (arXiv 0801.1809v3) — full text searched: no mention of p⁴ + 4 or of the identity. Stupuy 1896, Henry 1879 and Grun 2022 — searched: no mention.",
      "NOT searched: the later literature that uses the name « Sophie Germain identity », where an earlier critic of the attribution may already stand; Del Centina and Fiocca 2012 and 2018.",
    ],
    status: 'candidate',
    settle:
      "A person reads view 91 to confirm that f. 85 carries the two-squares argument and no factorisation, and checks the rest of Français 9118 and her other papers for the factorisation in her hand. Then search the literature on the name of the identity for anyone who has already traced it to Dickson's reading of Henry; if someone has, the entry is matched.",
  },
  {
    id: 'fr-9118-libri-1824-binomial',
    cote: 'fr-9118',
    pages: 'view 65 (f. 60)',
    kind: 'historical',
    claim:
      "A note in Français 9118 signed « G. Libri » and dated 1824 states that a prime p = 4k + 1 = a² + b², a odd, b even, satisfies 2·6·10⋯(4k − 2)/k! ≡ ±2a, with the sign fixed by a mod 4, and [(k+1)(k+2)⋯2k]² ≡ ±2b (mod p). Gauss announced these congruences in 1825 and printed them in 1828. The literature searched does not record that Libri had them, or that this dated note exists beyond Henry's one-line mention. No priority is claimed for Libri: Gauss may have had the result earlier, and Libri may have had it from him.",
    basis:
      "The dated source is the leaf: « Si p est un nombre premier de la forme 4k+1, qui, à ce qu'on sait, peut se mettre sous la forme a² + b², a étant impair, b pair : Je dis que l'on aura », three congruences « (mod. p) », « il faut prendre le signe + si a est de la forme 4n+1, et le signe − lorsque a est de la forme 4n−1 », « On peut décomposer de cette manière directement le nombre p en deux carrés », signed « G. Libri », « 1824 », in a hand other than the pieces before it. The transcription marks nothing doubtful on the leaf. It notes that the first two congruences have the same right-hand side although the second is the square of the first, and that nothing is struck.",
    ours:
      "The identification of the product with the central binomial coefficient C(2k, k), and the checks: the third and second congruences hold for p = 5, 13, 17, 29, and the first, as written, fails. The comparison with Gauss's statement, as Dickson reports it: ±e and ±f are the least residues of ½ r/k! and ½ r², with r = (k+1)⋯2k. Gauss has no congruence of the leaf's first, unsquared form.",
    literature: [
      'Del Centina and Fiocca 2012, « The correspondence between Sophie Germain and Carl Friedrich Gauss », AHES 66, 585–700 (doi:10.1007/s00407-012-0105-x) — read 26 November 2026 (PDF supplied by the user; full-text search, formulas poorly extracted): Libri appears for his life and his friendship with Germain; nothing on a binomial note of 1824.',
      "Henry 1879, Revue philosophique 8, p. 625 — read (archive.org OCR): « l'indication d'un procédé pour décomposer directement en deux carrés un nombre premier égal à un multiple de 4 augmenté de l'unité : elle est signée G. Libri et datée de 1824 ». No content.",
      "Dickson, History II, ch. VI, pp. 233–234 — read (archive.org OCR): the result is Gauss's, Göttingische gelehrte Anzeigen 1825 and Comm. soc. Gott. recent. 6 (1828), Werke II, pp. 168, 90–91, with Cauchy's proof. Libri is not named there, and none of the other entries for Libri found in the OCR of vols. I–III concerns it.",
      "Laubenbacher and Pengelley 2010, § 3.2 — read: Libri's number theory of 1820–1829 on congruences and Fermat; nothing on this congruence.",
      "NOT read: Libri's own memoirs (Mémoires de mathématique et de physique, Florence, 1829; Crelle 9, 1832), where he may have printed it; Del Centina 2005 (Historia Mathematica 32, the Germain–Libri letters in Florence); Del Centina and Fiocca 2018.",
    ],
    status: 'candidate',
    settle:
      "Read Libri's Mémoires de mathématique et de physique (1829) and his 1825 and 1832 memoirs for this congruence, and Del Centina 2005 for the note. If Libri printed it, or a study of Libri records it, the entry is matched. Whether Gauss's result was known in Paris before April 1825 is a separate question, and the leaf cannot answer it.",
  },
  {
    id: 'fr-9118-composition-objection',
    cote: 'fr-9118',
    pages: 'view 92 (f. 86)',
    kind: 'mathematical',
    claim:
      "An undated note of Germain's (f. 86) objects to Gauss's worked example of composition, (16, 3, 19) ∘ (8, 1, 37) = (8, −1, 37) in Disquisitiones art. 243, that the product « est aussi (13, −2, 23) », and that his theory of composition needs correcting. The objection fails: (13, −2, 23) is the composite of the opposite form (16, −3, 19) with (8, 1, 37), and Gauss's sign conditions on the composing transformation exclude it. No source searched records the note.",
    basis:
      "View 92: « Gauss pag. 372 dit que le produit des deux formes (16, 3, 19) (8, 1, 37) est (8, −1, 37) Ce produit est aussi (13, −2, 23) Comme on peut s'en assurer », « En général il y a toujours deux formes qui résultent du produit de deux formes données … Il semble que l'auteur n'a pas fait cette remarque, et alors il y auroit plusieurs choses à rectifier dans la théorie qu'il donne du produit de plusieurs formes quadratiques binaires ». Gauss's example is in art. 243 (French translation of 1807, p. 266: « (8, −1, 37) est la forme cherchée »). The leaf's « pag. 372 » (read on the image by the user on 29 November 2026; an earlier transcription had 272) is the example's page in the 1801 Latin edition, so she read it in Latin.",
    ours:
      "The verdict and the computation are the modernised reading's: the common determinant −295, the eight reduced forms, (16, −3, 19) ∘ (8, 1, 37) = (13, −2, 23), and the difference by the ambiguous class (5, 0, 59). The twelve numbers were checked on the view by the user on 29 November 2026; all four forms also have determinant −295.",
    literature: [
      'Dickson, History of the Theory of Numbers III (1923), archive.org historyoftheoryo03dickuoft — searched in full on 26 November 2026 (PDF supplied by the user): the composition chapter covers Gauss’s art. 235 and its later critics (Schläfli, Dedekind…), and Germain is not named anywhere in the volume.',
      'Laubenbacher and Pengelley 2010 (Historia Mathematica 37, doi:10.1016/j.hm.2009.12.002) — read in full on 26 November 2026 (PDF supplied by the user): their sources are Fr. 9114 (198r–208v, 92r–94v), Fr. 9115 (348r–349r) and the Moreniana; neither Fr. 9118’s composition leaf nor NAF 4073 is used.',
      'Del Centina and Fiocca 2012, « The correspondence between Sophie Germain and Carl Friedrich Gauss », AHES 66, 585–700 (doi:10.1007/s00407-012-0105-x) — read 26 November 2026 (PDF supplied by the user; full-text search, formulas poorly extracted): the forms (16, 3, 19) and (8, 1, 37) do not occur. The composition passage there is Gauss’s letter of 30 April 1807 objecting to a converse Germain had stated (« la somme des puissances n-emes … de la forme hh + nff », counterexample 15¹¹ + 8¹¹) and discussing classes C + C + D′ — a different exchange, not her objection to the Disquisitiones p. 372.',
      "Gauss, Recherches arithmétiques (1807), art. 243 — read (archive.org OCR): the example as the leaf reports it.",
      "Stupuy 1896, Henry 1879, Laubenbacher and Pengelley 2010 and Grun 2022 — full texts searched for the four forms, « 272 », « 372 » and « composition »: nothing. Dickson III, on composition — searched for Germain: no mention.",
      "Bucciarelli and Dworsky 1980, Sophie Germain: An Essay in the History of the Theory of Elasticity (doi:10.1007/978-94-009-9051-7) — full text searched on 29 November 2026 (PDF supplied by the user): they quote Gauss’s letter of 30 April 1807 and its counterexample 15¹¹ + 8¹¹ (pp. 22, 25–26) and cite many Fr. 9118 letters, but « composition », the four forms and f. 86 do not occur.",
      "Del Centina 2008, AHES 62, 349–392 (doi:10.1007/s00407-007-0016-4) — full text searched on 29 November 2026 (PDF supplied by the user): « 9118 », « composition », « quadratic form » and the four forms do not occur.",
      "A. Fiocca (University of Ferrara, co-editor of the Germain–Gauss correspondence), email to Michel Hua, 10 December 2026, after consulting A. Del Centina: neither recalls meeting the composition on f. 86 (view 92). She adds that an appendix to the Germain letters in Del Centina and Fiocca 2012 treats ternary forms of zero determinant, and that their introduction explains Germain's method there — a different subject from this leaf.",
    ],
    status: 'confirmed',
    settle:
      "Page (372, Latin edition of 1801) and the twelve numbers checked on the image on 29 November 2026; the whole text of the leaf re-read by Michel on the image on 7 December 2026; every Gauss quotation in the article (1801 pp. 365, 372; 1807 pp. 248, 256, 261, 266, 274) re-read by Michel on the scans the same day. Every study listed is silent on the leaf; the page does not date the note. Set to confirmed by Michel on 10 December 2026, after A. Fiocca's reply (she and Del Centina do not know the composition).",
  },
  {
    id: 'fr-9118-prize-1822-receipt',
    cote: 'fr-9118',
    pages: 'view 89 (f. 82)',
    kind: 'historical',
    claim:
      "Français 9118 keeps an Institut receipt dated 8 November 1821 for a memoir entered for the Académie's mathematics prize for 1822 (« le meilleur ouvrage, ou Mémoire de Mathématiques pures ou appliquées » of the two preceding years), under an epigraph signed Gauss. The literature searched records her prize memoirs of 1811, 1813 and 1815, and no entry for the 1822 prize. That the memoir was hers is an inference from where the receipt is kept, and is not claimed.",
    basis:
      "The dated source is the receipt: « Institut Royal de France. Paris, le 8 Novembre 1821. J'ai reçu un Mémoire pour concourir au prix de Mathématiques proposé par l'Académie Royale des Sciences pour l'année 1822 … ayant pour épigraphe : « Illecebris harum quaestionum ita sui implicatus ut eas deserere non potuerim. » Gauss. que j'ai numéroté I », signed Cardot, with « Monsieur Le chevalier de Karcher est prié de vouloir bien faire passer ce récépissé à l'auteur du Mémoire ci-dessus ». It is bound with the receipts of 21 September 1811 (Newton epigraph) and 21 September 1813 (Bacon), which Grun's transcriptions of the originals tie to her memoirs. The transcription marks nothing doubtful on it.",
    ours:
      "Only the observation that the receipt is a dated source for an entry to the 1822 prize, and the search. The Recherches of 1821 (deposited at the Institut library, per Delambre's letter of 23 July 1821 in this volume) are an obvious candidate for « l'ouvrage » and are not asserted. The epigraph's place in Gauss's works was not located.",
    literature: [
      'Del Centina and Fiocca 2012, « The correspondence between Sophie Germain and Carl Friedrich Gauss », AHES 66, 585–700 (doi:10.1007/s00407-012-0105-x) — read 26 November 2026 (PDF supplied by the user; full-text search, formulas poorly extracted): the 1816 prize and the memoirs are discussed; no receipt of 1822.',
      "Grun 2022 — read in full: the three prize memoirs of 1811, 1813 and 1815 and the 1821 Recherches; nothing on the 1822 prize, on « Karcher », or on this epigraph.",
      "Stupuy 1896, Henry 1879, Laubenbacher and Pengelley 2010 — searched for « 1822 », « Karcher », « Illecebris »: nothing relevant.",
      "NOT read: Procès-verbaux des séances de l'Académie des sciences, t. VII (1820–1823), which would record the entries and the award; Bucciarelli and Dworsky 1980; Del Centina and Fiocca 2018.",
    ],
    status: 'candidate',
    settle:
      "Read the Procès-verbaux for 1822 for the mathematics prize, its entries and its award, and Bucciarelli and Dworsky for any mention of an 1822 entry. If either names the memoir with this epigraph, the entry is matched, or it gains its author.",
  },
  {
    id: 'fr-9118-gauss-drafts-printed',
    cote: 'fr-9118',
    pages: 'views 43–47 (ff. 38r–41v)',
    kind: 'codicological',
    claim:
      "The two « Le Blanc » drafts to Gauss in Français 9118 have the texts of the letters Stupuy printed in 1896 as Nos. VI and IX of the correspondence. They carry the generalisation of Disquisitiones art. 357 to 4(x^{n^s} − 1)/(x − 1), the claim for n = p − 1 with p ≡ 7 (mod 8), and the conjecture det adj = D^{n−1}. Del Centina 2008 analyses the 1804 Fermat claim. None of this is new.",
    basis:
      "Stupuy 1896, pp. 254–258 (No. VI, signed « Le Blanc », to be answered via « M. Silvestre de Sacy … rue Hautefeuille ») and pp. 263–265 (No. IX): the same sentences as the drafts, from « le beau théorème contenu dans l'équation » to « des valeurs de Y et Z indépendantes du tâtonnement », and from « Après avoir réduit, suivant que vous l'indiquez, les formes ternaires » to « de l'ordre n(n − 1) ». Stupuy's text of the Lagrange quantity has the same two differing copies, « 7s⁴r⁴ » then « 7s⁴ », that the transcription records, but cites Lagrange's « page 252 » where the transcription reads « page 352 ».",
    ours:
      "The concordance, by opening and closing sentences; not a collation. Whether Stupuy printed from these drafts or from the letters Gauss received is not decided: Dickson (II, p. 732, n. 11) gives the first and third letters from Stupuy 1879 and from Boncompagni's « Cinq lettres » (1880), which come from Gauss's papers. The modernised reading's proofs (the generalisation by composition; the adjugate identity) are elementary and are not offered as findings.",
    literature: [
      'Del Centina and Fiocca 2012, « The correspondence between Sophie Germain and Carl Friedrich Gauss », AHES 66, 585–700 (doi:10.1007/s00407-012-0105-x) — read 26 November 2026 (PDF supplied by the user; full-text search, formulas poorly extracted): the two undated « Le Blanc » letters Stupuy printed « were drafts of the actual letters dated November 21, 1804 and November 16, 1805, held in Göttingen » (Boncompagni 1880 made it clear); they edit the 1804 letter, with the n = p − 1, 8k + 7 claim, and say Gauss’s letters to Germain are in Fr. 9118 except that of 30 April 1807. This settles the drafts’ relation to the sent letters.',
      "Stupuy 1896, Correspondance, Nos. VI and IX — read (archive.org OCR).",
      "Laubenbacher and Pengelley 2010, §§ 1.2–1.3 — read: Germain's « completely different claim » of her first letter to Gauss in 1804, which Del Centina analyses and transcribes and which they call incorrect.",
      "Dickson II, p. 732 — read: « stated in her first letter to Gauss, Nov. 21, 1804, that she could prove that xⁿ + yⁿ = zⁿ is impossible if n = p − 1 ».",
      "Del Centina 2008 read in full (26 November 2026): it edits the 1804 claim on n = p − 1 in its appendix 1, from the Göttingen letter.",
    ],
    status: 'matched',
    settle:
      "Settled as printed. What remains for a person: the page of Lagrange's 1775 memoir (« 252 » in Stupuy, « 352 » in the transcription), Del Centina and Fiocca 2012 settle the drafts' relation to the letters sent (21 November 1804, 16 November 1805).",
  },
  {
    id: 'fr-9118-legendre-euler-notes-dated',
    cote: 'fr-9118',
    pages: 'views 47–48 (ff. 42r–43r), 57–58 (ff. 52r–53r), 63–64 (ff. 58–59)',
    kind: 'codicological',
    claim:
      "The three Legendre pieces on Euler's vibrating lamina, whose date and order the modernised reading leaves open, are printed by Stupuy (1896) as Nos. XIII–XV: the note on sin ½ω (« Pag. 155 ») first and « sans date », then « Paris, ce 19 janvier 1811 », then the § 47 note dated « 28 janvier 1811 ». Grun 2022 reprints them in that order, as Legendre's first, second and third letters. The year 1811 against the leaf's « 1814 », and « ma 1ère note » as the Pag. 155 note, are therefore already the printed reading.",
    basis:
      "Stupuy 1896, pp. 287–291 (No. XIII, « Sans date », beginning « L'équation sin ½ω = 0 n'est pas une conséquence nécessaire de l'équation à résoudre » and ending on 3α, 3β), p. 291 (No. XIV, « Paris, ce 19 janvier 1811 », « La multiplication par sin ½ω, contre laquelle je m'étais élevé dans ma première note ») and p. 295 (No. XV, « 28 janvier 1811 », « Euler n'a traité qu'en passant et par forme d'exemple son problème § 47 »). Grun 2022, annex B, pp. 204–208, from Stupuy. The reading reports the year on ff. 52r–53r as read « 1814 », against a postmark of January 1811, and calls the § 47 note undated.",
    ours:
      "Only the observation that the printed edition answers the reading's two open questions. Stupuy's dates and order are an editor's: where his « 28 janvier 1811 » for the § 47 note comes from, when the reading finds no date on ff. 42r–43r, is not known.",
    literature: [
      "Stupuy 1896, Correspondance, Nos. XIII–XV — read (archive.org OCR).",
      "Grun 2022, annex B, pp. 204–208 — read: the three letters, with the dates above; ch. 4, p. 47, ties them to her work on Euler before the 1811 deadline.",
    ],
    status: 'matched',
    settle:
      "A person reads the year on f. 53 and looks on ff. 42r–43r and their address leaf for the « 28 janvier 1811 » Stupuy prints. The transcriptions are not to be corrected from Stupuy.",
  },
  {
    id: 'fr-9118-reponse-and-physics-printed',
    cote: 'fr-9118',
    pages: 'views 40–42 (ff. 35r–36v); 94–96 (ff. 88–90)',
    kind: 'codicological',
    claim:
      "Two groups of leaves that the modernised reading leaves unattributed are already printed and attributed. Henry (1879) printed the « Réponse aux questions de Mlle *** » from Français 9118, dated it 1790–1800 and gave it, by inference, to the geometer Cousin. Stupuy (1896) printed the three physics leaves — Abeille on cold, the answer on fire and light, « Idées sur les sens » — among Germain's Pensées diverses.",
    basis:
      "Henry 1879, pp. 623–625: the text from « Pour faire sentir et évanouir le Paradoxe apparent qui résulte de la propon de M. Monge » to the advice on Bossut's algebra. At p. 625 the attribution: Bernard's letter offering « le géomètre Cousin », and Lalande's of 4 November 1797 naming « son ami Cousin », make it « de toute vraisemblance » Cousin's. Stupuy 1896, Pensées diverses, pp. 241–243: « M. Abeille pense que le froid est un être réel », « L'objection de M. Abeille contre mon opinion sur le feu et la lumière », « Idée sur les sens ».",
    ours:
      "Only the concordance. Henry's attribution to Cousin is his inference and is not adopted. Stupuy's attribution of the physics leaves is an editor's, and the reading's note on the rounder hand stands. Henry (p. 619) says Stupuy's Pensées came from Français 9114, so the physics pieces may exist there in another state.",
    literature: [
      "Henry 1879, Revue philosophique 8, pp. 623–626 — read (archive.org OCR).",
      "Stupuy 1896, Pensées diverses, pp. 241–243 — read (archive.org OCR).",
    ],
    status: 'matched',
    settle:
      "Settled as printed. Open, and not this entry's: the hand of the physics leaves against a dated autograph, and whether Français 9114 holds another state of them.",
  },
  {
    id: 'nal-1644-printed-recognitione-emendatione',
    cote: 'nal-1644',
    pages: 'views 5–141 (writer’s ink leaves 1–66)',
    kind: 'codicological',
    claim:
      'The two treatises of NAL 1644 — « De Recognitione Æquationum », views 5–68, and « De æquationum Emendatione tractatus secundus », views 69–141 — are the text Viète’s « De æquationum recognitione et emendatione tractatus duo » printed (Paris 1615, ed. Anderson; Opera, Leiden 1646, pp. 84–158). The chapters are the same in number, order and substance: 21 and 14, none merged, split or missing. Every numerical example on the leaves is in the printed text. This is NOT new: Delisle 1888 already catalogued the volume under these two titles, and Tannery (1902) had collated it with the Opera of 1646; it is kept, matched, because the collation also checks the later reader’s page references.',
    basis:
      'Headings on the leaves: « Francisci Vietæ De Recognitione Æquationum tractatus. » (v. 5) and « Francisci Vietæ. De æquationum Emendatione tractatus secundus. » (v. 69). Opera 1646 p. 84 opens with the same heading and the same first chapter title, « De dignoscenda æquationum constitutione ex Zetesi, Plasmate, & Syncrisi », and the same incipit, « Generalem & generaliter traditam de numerosa potestatum resolutione doctrinam ». De emendatione begins on p. 127. P. 158 carries the closing sentence the leaf gives at v. 141, « Atque hæc elegans … coronida tandem imponito », and « FINIS ». The later reader’s references therefore agree with this edition: « pag. 84 » on the cover and at v. 5, « p. 127. editionis 1646 » at v. 69, and « pag. 158 editionis elzevir. anni 1646 » at v. 141. Examples checked in print include 1Q + 10N = 144 (p. 85), the double series of √59319 (p. 87), 1C − 300N = 432 (p. 91), 124992N − 1CC = 249920 (p. 111), 63QC − 1CC = 916 132 832 (p. 112), 1C − 96N = 40 (p. 133), 39N − 1C = 70 (p. 135), 1QQ + 832N = 1680 (p. 142), 1C + 81N = 702 and 1C + 6N = 2 (pp. 149–150), and 1QC − 15QQ + 85C − 225Q + 274N = 120 (p. 158).',
    ours:
      'The chapter-by-chapter collation. The printed text was searched only to see whether each statement is there; nothing in the edition was taken from it, and no gap or doubtful reading of the transcriptions was filled from it. Differences seen, all in chapter titles: Cap. IIII « desinunt » on the leaf, « existunt » in print; Cap. IX–XIIII « Deductio » on the leaf, « Deductiva » in print; Cap. XII « solidasque » on the leaf, « solidasve » in print. The Opera misnumbers Cap. XVIII as « XV », and the 1615 edition does not. The leaf’s own chapter numbers are corrected in several places (VIII→IX, XX→X …), and the corrected numbers are the printed ones. Two things on the leaves are not on the Opera pages that print them, pp. 89–91: the second hand’s margin proofs in Cap. VI (v. 13–18, « demonstratum a nobis ad sectiones angulares ») and its « vide Zet. 20 lib. 2 ». The 1615 margins were not checked. The collation also bears on some transcription doubts — at v. 5 the print has « num gnarus Anatomices invertet » where the transcription reads « ne ignarus [Anat… struck] imitetur », with doubt — and those doubts are left to a transcription revision; the edition does not settle them from print.',
    literature: [
      'Viète, Opera mathematica, ed. van Schooten, Leiden, Elzevier, 1646 — archive.org bub_gb_25iHrtJpy9oC, pp. 84–159 read page by page (p. 84 also seen here as an image). The pagination jumps from 112 to 123 with no break in the text.',
      'Viète, De æquationum recognitione et emendatione tractatus duo, Paris, Laquehay, 1615 — archive.org bub_gb_Q4dbiZ0apcUC: title page, front matter, pp. 63–64, 120, 128–129, 131, 133, and the OCR. De recognitione runs pp. 1–64, and De emendatione begins on p. 65.',
      'Delisle, Catalogue des manuscrits des fonds Libri et Barrois, 1888, p. 166, no. CXX — read by the search: « Nouv. acq. lat. 1644. (Libri, 1201.) Papiers de François Viète. Volume jadis coté G », then the two titles and « Fragments astronomiques ».',
      'Catalogue of the manuscripts at Ashburnham Place, Part I (Libri), no. 1201 — read by the search: « Francisci Vietae Opera nonnulla », paper, folio, 16th century, « en grande partie autographe ».',
      'BnF Archives et manuscrits, the NAL 1644 notice and the notice for the group NAL 1643–1644 — read by the search: bought from Trübner, 23 February 1888; bibliography « Voy. Catal. du fonds Libri, p. 166 »; no contents and no date.',
      'Tannery’s answer to Braid, L’Intermédiaire des mathématiciens 9 (1902), p. 329 (Mémoires scientifiques X, pp. 410–411) — read here: he had collated the two treatises of NAL 1644 with the Opera of 1646 and found only typographical differences, mostly notation. The identification and a 1646 collation are therefore his before this edition’s; Tannery 1896 (Bulletin des sciences mathématiques, pp. 209–210) already calls it an old copy.',
      'Not reached: Witmer, The Analytic Art (1983), Van Egmond’s 1985 catalogue of Viète’s printed and manuscript works (only its line for ff. 67r–79v seen), Hoffmann’s 1970 reprint of the Opera and its introduction, Grisard’s thesis (1968 or 1970), Busard 1964, Hofmann 1962.',
    ],
    status: 'matched',
    settle:
      'Nothing further for the identification. Two things remain open: collating the 1615 margins against the second hand of v. 13–18, and a full word-by-word collation, which would tell the leaf’s own variants from the transcription’s misreadings.',
  },
  {
    id: 'nal-1644-anderson-exemplar-lacunae',
    cote: 'nal-1644',
    pages: 'views 62, 64, 107, 108 (and 32, 50, 140)',
    kind: 'codicological',
    claim:
      'Anderson, in his 1615 edition, says his copy lacked four passages, or needed them reworded, and that he supplied them. On all four the main text of NAL 1644 agrees with the copy he describes. In each case the leaf’s margin carries the passage Anderson printed, in wording that agrees with his list. The link between NAL 1644 and Anderson’s work is NOT new: Tannery (1902), answering Braid, called the volume an old copy representing Anderson’s final redaction and saw Anderson’s hand in some margins, but he collated it against the Opera of 1646 and gave no passage. What no source read here gives is this passage-level collation against the 1615 edition and Anderson’s list, which shows the leaf’s text in the state of the exemplar and Anderson’s redaction in its margins.',
    basis:
      'Anderson 1615, list « Quæ nos ad plenam Autoris mentem in exemplari deesse visa suppleuimus, aut a Typographis & Anagnostis commissa siue omissa animaduertimus ». The four passages: (1) Cap. 18 prop. 14 (« deerant in Exemplari »: the clause defining Z plano-solidum). V. 62 does not define Z in its text, and a note in the smaller marginal hand gives it: « Z planosolidum quod fit … solido … cubo a duabus … in quadratum compositæ ex prima et secunda ». (2) Cap. 19 prop. 4 (« deerant in exemplari nostro, differentia est B, & fit Z plano-planum ex ductu utriusvis extremæ in cubum differentiæ reliquarum, alternè sumptarum »). V. 64 breaks off at a cross with no verb, and the margin at the same cross reads « differentia est B et fit Z planoplanum ex ductu utriusque inter extremas in cubum differentiæ reliquarum alterne sumptarum ». (3) Emendatio, Th. 2 of problem 2 (Anderson: the copy’s words « ex applicatione quadrati aggregati laterum, minus triplo rectangulo sub lateribus, ad rectangulum sub lateribus », changed to « ex applicatione cubi a D plano, ad differentiam quadruplam quadratorum a D & B »). V. 107 has the first wording in its line, ringed off, and in the margin « ex applicatione quadrati [cubi] a Dp. ad differentiam quadruplati quadratorum a D et B ». (4) Th. 3 following (« hæc prorsus deerant in exemplari, & fit Z plano-planum ex applicatione cubi a D plano, ad aggregatum quadruplum quadratorum a D & B »). V. 108 strikes a line of its own, and the margin reads « et fit Z plano-plano ex applicatione cubi a D pl. ad aggregatum [quadruplum] quadratorum a Bq + Dq ». Three other items on the list are errors the main text also has, with the margin correcting two of them: the missing negation sign before « E cubo » (list p. 26; v. 32); « omnibus per A divisis » for « per A − E » (list p. 44; v. 50); and, at Emendatio Cap. XIIII prop. 3, the omitted « − Aqq » and « 16 C » for « 10 C » (list p. 129; v. 140, both corrected in its margin). The 1615 page itself still prints 16 C.',
    ours:
      'The collation of Anderson’s list, and of the 1615 pages it names, against the transcriptions — not the link itself, which is Tannery’s. It refines his reading: at the four places the list gives to the exemplar, the text is the exemplar’s and the redaction is marginal, so the volume is less a copy of Anderson’s final redaction than the support it was made on, or a copy of one. Tannery’s shared error « vocum » for « vitium » (1646 p. 134, l. 12 from foot) is the italic summary under « De Anastrophe », 1615 p. 79 (« Aut quemadmodum aduersus vocum Ἀμφιβολίας »); at v. 83 the transcription reads « Et quemadmodum ad nostras [vicinas] ὑπερβολάς », doubtful, so the shared error is to verify on the image. The « short fragment on the cubic » Tannery puts at the start and gives to Anderson is the small leaves A–B of v. 2–3 (« Facillima resolutio æquationum cubicarum affectarum »), in a hand the transcription calls different from the treatises’. The list itself was read here on the page images (1615, the two leaves after the preface). Nothing is attributed. The pattern fits NAL 1644 being Anderson’s exemplar, a copy made from it, or its source corrected against his edition, and it does not choose between these. Against too simple a reading: several items on the list that are printer’s slips are correct in the leaf’s text (list pp. 8, 15, 81, 85, 89), and the clause « & 378 − 351 est 27, cubus a latere 3 », which Anderson says he inserted, stands in the text of v. 122, with its « et » written over. Caveats from the apparatus: the v. 62 margin is struck and read only in part (« lecture très incomplète »). At v. 64 « utriusque » is doubtful. Batch 4 cannot say whether the smaller hand of the v. 61–66 margins is the writer’s. Batch 6 takes the v. 105–119 margins for the text’s own hand and ink. Two further notes may bear on a copy but match no item of the list: the probable « transcripta ex exemplari » (v. 100) and the very doubtful, struck « deerant hæc in exemplari » (v. 114).',
    literature: [
      'Braid, question 2406, L’Intermédiaire des mathématiciens 9 (1902), p. 206, and Tannery’s answer, same volume p. 329, reprinted in Tannery, Mémoires scientifiques X (1930), pp. 410–411, no. 21 (archive.org in.ernet.dli.2015.377303) — read here on the page images. Braid asks whether NAL 1644 settles what is Viète’s and what Anderson’s. Tannery collated « le manuscrit Bibl. Nat. lat. n. a. 1644, avec l’édition de 1646 »: typographical differences only, mostly notation; « une copie ancienne (pas plus de la main d’Anderson que de celle de Viète) », « passablement incorrecte », whose gross errors recur in print; if Anderson’s account is true, it represents his final redaction from Viète’s drafts; marginal corrections « de plusieurs mains différentes », some not in print, some apparently in Anderson’s hand (known from his notes in the Sorbonne copy of Bachet’s Diophantus). This matches the link; it gives no passage.',
      'Tannery, review of Ritter, Bulletin des sciences mathématiques, 2e sér., 20, 1re partie (1896), pp. 204–211, the MS at pp. 209–210 (HathiTrust hvd.32044102908712) — read by the search: « MS. lat. nouv. acq. 1644 (copie ancienne) », notation, an equation at « page 13 v. » against Elzevier p. 98.',
      'Anderson, preface « Ad Matheseos studiosos » and supplement list, in Viète, De æquationum recognitione et emendatione, Paris 1615 — archive.org bub_gb_Q4dbiZ0apcUC, read. Anderson had Viète’s « adversaria » from Jacques Aleaume. His copy was corrupt in many places and mutilated in some, and he restored what seemed missing « pro sensus exigentia ».',
      'Ritter, François Viète, inventeur de l’algèbre moderne (1895), p. 72, on Anderson’s corrupt exemplar, and p. 98, which says Libri 1201 and 1304 were « réintégrées à la Bibliothèque Nationale » — read by the search. Neither connects NAL 1644 with Anderson’s copy.',
      'Bigourdan, Comptes rendus 162 (1916), pp. 237–240, read here on the page images: « la majeure partie du no 1644 des Nouv. acq. lat., jusqu’au feuillet 66, pourrait être de la même main que le no 7274 du fonds latin », which he takes to be Viète’s own draft of the Harmonicon. This is a claim about the hand, and it says nothing of Anderson.',
      'Pantin, Littérales 3 (2003), p. 123 n. 22, and Vacca, Comptes rendus 162 (1916), pp. 676–679 — read by the search. Neither discusses the algebra of NAL 1644.',
      'Searched, nothing found: HAL full text, arXiv, Persée, and the Historia Mathematica open archive, for NAL 1644 or « nouv. acq. lat. 1644 » with Viète. The Libri sale catalogues of 1847–1864 list no Viète manuscript.',
      'Van Egmond 1985, in Folkerts and Lindgren (eds.), Mathemata (Boethius 12) — seen through the search only: lists NAL 1644 ff. 67r–79v as « miscellaneous autograph pages », Libri 1201; its entry for the two treatises not read. Busard, Centaurus 10 (1964), 65–126 — not read; about NAL 1643, said at second hand to call ff. 67–79 of NAL 1644 autograph. Hofmann, Math.-Phys. Semesterberichte 8 (1962), 191–214 — mentions lat. 1644 for these treatises; pages not seen. Delisle 1891, t. II, p. 664 — the papers of Viète, NAL 1643 and 1644; nothing on Anderson.',
      'Not reached, and the first places the narrowed claim can fail: Grisard’s thesis (SUDOC PPN 174496044 dates it 1970; Van Egmond and a reviewer of Witmer, 1968; only copy Sorbonne, Réserve I 4= 1248) and his Baroque 7 (1974) article; Busard 1964; Van Egmond’s entry for the treatises; Hofmann 1962; Hoffmann 1970, p. X*; the Vuibert collective volume of 2005. Witmer 1983 probably does not discuss the manuscript (inferred from full-text search counts, not checked).',
    ],
    status: 'candidate',
    settle:
      'The link is matched by Tannery 1902; what stays candidate is the 1615 passage-level collation. Read Busard 1964, Grisard’s thesis, Van Egmond’s entry for the treatises and Hofmann 1962. If none describes this agreement, compare hands: the text and margins of v. 62–64 and 105–108, and leaves A–B (v. 2–3), against Anderson’s notes in the Sorbonne copy of Bachet’s Diophantus (Tannery’s sample), autographs of Aleaume, and lat. 7274, which Bigourdan puts forward for the text hand. Reread v. 83 for « vocum ». That comparison decides which of the three readings in `ours` holds. Whose the hands are is not claimed here.',
  },
  {
    id: 'nal-1644-harmonicon-partial-copy-folios',
    cote: 'nal-1644',
    pages: 'views 142–163 (writer’s ink leaves 67–79)',
    kind: 'codicological',
    claim:
      'The astronomy leaves of NAL 1644 are the « copie partielle (nouv. acq. lat. 1644, fol. 67-79) » of Viète’s Harmonicon coeleste that Pantin cites. Her folios are the volume’s own ink series, not a library foliation: fol. 67–79 are Gallica views 142–163. Bigourdan’s « jusqu’au feuillet 66 », on the same series, ends at views 140–141. This is NOT new as an identification; the view mapping is the finding.',
    basis:
      'The ink series on the rectos runs 1–79 without a gap across the volume. Leaf 67 is view 142, which opens « Ad Tabulas Prostaphæreseōn Lunarium ». Leaf 79 is view 162, the Mercury « Δεδομένον », whose verso, view 163, is the last written page. Leaf 66 is view 140, and its verso, view 141, closes the Emendatio with « Finis ». Libri 1841 describes the contents of lat. 7274 under titles that recur on these leaves. He lists Viète setting out « l’hypothèse de Tycho-Brahé »; then « ad tabulas prostaphæreseon lunarium », five propositions seeking the first prostaphaeresis, the mean altitude, the second prostaphaeresis of the anomaly, the radius of the epicycle and the greatest prostaphaeresis, closed by a table (views 142–147 hold the same five propositions and table); and « Harmonici Ptolemæi constructio, caput XII », which he quotes as beginning « Copernicus sibi suarumque hypotheseon si qua est præstantiæ detrahit, adeo eas mala construxit geometria » (view 157 reads « … mala construit Geometriâ »).',
    ours:
      'The concordance of Pantin’s and Bigourdan’s folios with the views, and the matching of Libri’s summary against the transcription. Libri describes lat. 7274, not NAL 1644, and his summary was matched here title by title only; the order of the pieces and their texts were not collated. The astronomy is attributed only as these sources attribute it. From the leaves themselves the edition draws nothing: no author, and no date from Tycho’s name, which the fair copy of v. 150 strikes out for « ab Astroscopo Dano ».',
    literature: [
      'Pantin, Littérales 3 (2003), the article running-headed « Les principes de cosmographie (1637) », p. 123 n. 22 — read here on the page image: four manuscripts plus « une copie partielle (nouv. acq. lat. 1644, fol. 67-79) », with an index in NAF 3282, ff. 119–123.',
      'Libri, Histoire des sciences mathématiques en Italie, t. IV (1841), p. 23 and Note I, pp. 297–302 — OCR read here: lat. 7274, « Francisci Vietæ ad Harmonicon cœleste libri quinque priores ». The complete autograph is Florence, Magliabechiana, cl. XI no. 36.',
      'Bigourdan, Comptes rendus 162 (1916), pp. 237–240 — read here on the page images: lat. 7274 described; NAL 1644 described up to f. 66 (the algebra) and its « fragments astronomiques » mentioned, with no folios for them.',
      'Vacca, Comptes rendus 162 (1916), pp. 676–679; Kristeller, Iter Italicum I, p. 118, and III, pp. 290–291 (NAL 1643–1644, « 45 and 79 fols. »); Delisle 1888, p. 166 — read by the search. None gives folios for the astronomy of NAL 1644.',
      'Carman, Journal for the History of Astronomy 54 (2023), 55 (2024), 56 (2025), including « François Viète and his versions of the Tychonic lunar models », and Historia Mathematica 58 (2022) — abstracts only. It is not known which manuscripts he used, nor whether he cites NAL 1644.',
      'Swerdlow, JHA 6 (1975) — full text not reached. Its reference list gives sigla F1, F2, R, P and no NAL 1644.',
    ],
    status: 'matched',
    settle:
      'Read Carman’s JHA articles for their manuscript sigla. If they cite NAL 1644 by folio, the concordance given here serves them; if they do not use it, the leaves’ « restitution » of Tycho’s lunar hypothesis (v. 148–152) is the thing to compare with his versions of Viète’s Tychonic models.',
  },
  {
    id: 'nal-1644-lalande-notes',
    cote: 'nal-1644',
    pages: 'views 1, 5, 69, 141',
    kind: 'codicological',
    claim:
      'The notes the transcriptions give to « a later reader », referring to the Elzevier edition of 1646, are by rapprochement the ones Bigourdan attributes to Lalande. He places them « sur la couverture primitive et sur les marges », and says Lalande compared the manuscript with the Opera of 1646. The identification of the hand is Bigourdan’s; this edition makes it only by bringing the two together.',
    basis:
      'V. 1, the cover: « imprimés, pag. 84 de l’edition d’Elzevir 1646. in folio p 158 », and a small table « de æquationum recognitione 1. / De emendatione æquationum 32 ». V. 5: « page 84 de l’edition d’Elzevir 1646 in folio. » V. 69: « p. 127. editionis 1646. » V. 141: « pag. 158 editionis elzevir. anni 1646, infolio. » The transcriptions put them all in one small, later hand; all are on the cover or in margins, and all compare the leaves with the 1646 edition. Bigourdan: « Sur la couverture primitive et sur les marges de ce manuscrit 1644 se trouvent quelques notes de la main de Lalande, qui l’avait comparé à l’Ouvrage : Francisci Vietæ Opera mathematica…, in-fo, 1646, publié par Schooten, chez Elzévier. »',
    ours:
      'The rapprochement only; no hand was compared. On v. 1 « pag. 84 », « p » and « de » are read with doubt, and « emendatione » likewise. The « 1 » and « 32 » of the cover table match the ink leaves where the two treatises begin (v. 5, v. 69); that is the reading’s observation, not something the table says.',
    literature: [
      'Bigourdan, Comptes rendus 162 (1916), p. 240 note — read here on the page image.',
      'Not searched: Lalande’s own writings on Viète, or any mention by Lalande of having handled this volume.',
    ],
    status: 'matched',
    settle:
      'Compare the hand of the four notes with a dated Lalande autograph. Only a person can make the identification.',
  },
  // NAF 13504 — find-novelty pass, 8 December 2026, Opus 5.5 (claude-opus-5-5),
  // the model that wrote naf-13504.modern.tex. Printed books were SEARCHED, not
  // copied: t. VII of the Opuscules through the archive.org OCR of a
  // Google-digitised copy (bub_gb_azTSmh0X7QAC), the Petersburg Acta through
  // archive.org OCR (actaacademiaesci01impe). No image of NAF 13504 was read.
  // Result of the pass: both pieces of the volume are printed in Opuscules
  // mathématiques t. VII (1780), so no mathematical entry is proposed; what
  // remains is about the object.
  {
    id: 'naf-13504-printed-in-opuscules-vii',
    cote: 'naf-13504',
    pages: 'views 9–95 (ff. 1r–44r)',
    kind: 'codicological',
    claim:
      "Both pieces of NAF 13504 are printed in d'Alembert's Opuscules mathématiques t. VII (Paris, Jombert, 1780): « Sur l'intégration de quelques équations différentielles » (views 63–95) as § III of the fifty-fifth memoir, pp. 377–383, and the « Appendice » (views 9–61) at pp. 384–395. The leaves are therefore an autograph of printed texts, not unpublished texts.",
    basis:
      "Every heading and page reference on the leaves recurs in the printed table and text of t. VII: « page 16, art. 40, lig. 8 », « LIIe Mem. §. 11 [II]. p. 45 », « p. 171 art. 134 », « LIII memoire art. 134 p. 172 », « page 34 », « p. 96 », « art. 112 du LIIIe memoire »; the LIIe memoir of t. VII has a § II on probabilities and a § III on differentials reducible to arcs of conic sections; the LIIIe is on the attraction of elliptic spheroids. The articles of both pieces run in the same order and with the same numbering in print, down to the Lexell reference of art. 15 and the closing « très facile ».",
    ours:
      "The page-by-page match, made by searching the OCR, and only that. The text of both pieces is d'Alembert's printed text. The departures the modernised reading footnotes (A = 2^n − 1 for 2(2^n − 1) at v. 15, the factor 2n at v. 49, the sign and dz² of v. 89, the « horizontal » attraction of v. 57) are, as far as the OCR shows, in the printed text as well, so they are remarks on the 1780 text, not on an unpublished draft. The OCR also settles three readings of the transcription without any image: the lacuna under the blot of v. 23 is not one in print (the condition is printed without an extra word); the third multiplier of art. 11 (v. 83) is printed as ζ; the long-tailed letter of remark 1 (v. 11–13) is printed as y.",
    literature: [
      "d'Alembert, Opuscules mathématiques t. VII, Paris 1780, archive.org bub_gb_azTSmh0X7QAC (OCR, djvu.txt) — read 8 December 2026: title page (Tome VII, 1780), Table des titres, pp. 371–395, the « Fautes à corriger » after p. 395, and the Academy's approbation for t. VII and VIII signed by Condorcet in July 1780. A second archive.org copy (opusculesmathma01alemgoog) has no text file (404).",
      "Issue #9 of this project, as relayed in issue #14: NAF 13504 absent from Œuvres complètes vols I/4a, I/6 and I/7 — those are not the volumes that would hold it: the Opuscules are série III of the Œuvres complètes.",
      "BnF catalogue (SRU, 8 December 2026): of the Œuvres complètes edition of the Opuscules, only t. I (III/1, 2008) and t. III (III/3, 2011) are catalogued; no volume for t. VII. The HAL abstract of III/1 (hal-00923751) was seen; it announces the further tomes, nothing on t. VII.",
      "dalembert.academie-sciences.fr (the Œuvres complètes site) — refused: « temporary shutdown » page on 8 December 2026.",
      'BnF Archives et manuscrits, notice cc6209w (NAF 13504): « Notes mathématiques », XVIIIe s., 44 f., 225 × 158 mm; no mention of the Opuscules.',
      'HAL API: no record citing « 13504 » with d\'Alembert. Google Books API — refused (quota exceeded). Persée full-text search — returned only facet lists, no usable hits.',
    ],
    status: 'matched',
    settle:
      "Collate the leaves against page images of t. VII, pp. 377–395 (Gallica or archive.org), rather than the OCR, and list the variants. Three places where the OCR seems to differ from the leaves are worth checking first: « il n'y aura pas de flexion » (v. 45; the OCR shows no « pas »), « mem. de Berlin 1746 » (v. 49; OCR reads 1745) and « Tome VI … p. 86 » (v. 61; OCR illegible). The edition's own contribution then becomes a collation and a modern reading of a printed text.",
  },
  {
    id: 'naf-13504-casting-off-marks',
    cote: 'naf-13504',
    pages: 'view 15 (f. 4r) and view 61 (f. 27r)',
    kind: 'codicological',
    claim:
      "The two boxed marginal notes of NAF 13504, « 385 Ccc. » on view 15 and « 393 Ddd. » on view 61, mark exactly where pages 385 and 393 of Opuscules t. VII begin, and those are the first pages of the gatherings signed Ccc and Ddd. The leaves are therefore the copy from which the Appendice was set, marked in the printing house; no source searched here says that the printer's copy of any part of the Opuscules survives.",
    basis:
      "On view 15 the note answers a box drawn round « étant » in the text; printed p. 385 begins with that word and carries the signature Ccc at its foot. On view 61 the note answers a bracket placed before the « = » of the formula of art. 6; printed p. 393 begins with that sign and carries the signature Ddd. The gatherings are of eight pages (Bbb on p. 377, Ccc on 385, Ddd on 393), and the Appendice begins on p. 384, so these are the only two sheet starts that fall inside the Appendice; both are marked, and nothing else is.",
    ours:
      "The match of the two marks with the printed page breaks and signatures, made on the OCR, and the inference that they are compositor's or casting-off marks. The letters after 385 and 393 are doubtful on the leaves (\\uncertain{cc}, \\uncertain{Ddd} in the transcription); the numbers are not. The transcription had already guessed « a printer's page and signature mark » without seeing the book. Whose hand the marks are in is not established. The § III leaves (views 63–95) carry no such mark, and the page-like ink series 181–197 on them, the 1a–9 and 1.–10. series, and the « 236 » of view 96 remain unexplained.",
    literature: [
      'Opuscules mathématiques t. VII (1780), archive.org bub_gb_azTSmh0X7QAC OCR — read: page heads 384–395 and signature lines « Op. Mat. Tom. VII. Bbb / Ccc / Ddd ». The page images were not looked at.',
      'BnF notice cc6209w (NAF 13504) and the Gallica record of the volume: no mention of printer\'s copy or of the Opuscules.',
      'Not searched, and the first places this claim can fail: the introductions of Œuvres complètes III/1 (2008) and III/3 (2011) on the manuscripts of the Opuscules; Irène Passeron\'s Inventaire analytique de la correspondance (2009) and the correspondence with Jombert; any census of d\'Alembert manuscripts (Institut de France, Archives de l\'Académie des sciences). The Œuvres complètes site, which would list them, refused (shut down).',
    ],
    status: 'candidate',
    settle:
      "Look at the page images of t. VII, pp. 384–386 and 392–393, to confirm the page breaks fall at « étant » and at « = »; then ask the Groupe D'Alembert (série III editors) whether printer's copy of any tome of the Opuscules is known, and whether NAF 13504 is in their census of manuscripts.",
  },
  {
    id: 'naf-13504-copy-differs-from-print',
    cote: 'naf-13504',
    pages: 'views 9, 61, 63',
    kind: 'codicological',
    claim:
      "NAF 13504 does not hold the whole printed Appendice: printed t. VII has two remarks more (on the LIIIe memoir, art. 156, p. 168, and on the LVe memoir, § II), and the leaves write « fin du Septieme Volume » under the remark on art. 112 (view 61), where print continues with those two. The leaves also number the integration piece « §. XIII » corrected to « IV », where the printed table gives it as § III of the LVe memoir, and bind it after the Appendice, where print has it before.",
    basis:
      "View 61 ends art. 6 of the art. 112 remark and then « fin du Septieme Volume », in a browner, steadier ink. The seven remarks on the leaves come in the order printed, which the « Fautes à corriger » of t. VII put down to an oversight of the printer and set right in the table; on the leaves they fall into two packets numbered separately, an old pale-brown series « 1a », 2–9 on views 11–35 and a black series « 1. »–« 10. » on views 39–61. View 63: « XIII » struck, « IV » written above in the ink of the text.",
    ours:
      "The comparison with print. Whether the two missing remarks were sent on other leaves, added in proof, or lost from this volume, the leaves do not say; nor do they say what « XIII » and « IV » counted. That the two packets show the order of the copy as sent to the printer is an inference, and the modern mounts make the present binding order no evidence of it.",
    literature: [
      'Opuscules mathématiques t. VII (1780), archive.org OCR — read: Table des titres (LVe memoir, § III on p. 377; the Appendice with nine remarks), pp. 377–395, and the « Fautes à corriger », which give the right order of the remarks.',
      'Not searched: the Œuvres complètes volume for t. VII (not in the BnF catalogue on 8 December 2026); the literature on the manuscripts of the Opuscules.',
    ],
    status: 'candidate',
    settle:
      'Check whether the two remarks missing here (LIIIe Mém. art. 156; LVe Mém. § II) survive in manuscript elsewhere — the first place is the census of the Groupe D\'Alembert — and look at the printed § III on the page images to see whether a struck number is visible there too.',
  },
  {
    id: 'naf-13504-lexell-1777-memoir',
    cote: 'naf-13504',
    pages: 'views 91–95 (ff. 42r–44r)',
    kind: 'historical',
    claim:
      "The « mem. de Petersbourg de 1777 » that art. 15 answers is Lexell's « De methodis quae adhiberi possunt ad integrandas aequationes differentiales lineares, quas differentialia plurium variabilium ingrediuntur », Acta Academiae Scientiarum Imperialis Petropolitanae pro anno 1777, pars prior, from p. 61; the leaves of the integration piece are thus later than that volume and earlier than the approbation of t. VII in July 1780. This is a bracket for the writing of the leaves, not a priority claim: the method answered is printed in 1780.",
    basis:
      "Dated sources only. Art. 15 cites « les mem. de Petersbourg de 1777 » and Lexell by name, and says Lexell finds the method of « ma Dynamique » inapplicable to equations with differentials of different orders. Lexell's memoir, § 2, names d'Alembert's Dynamique and says that it is not clear to him how its method applies when first differentials dx, dy, dz occur beside the second ones, still less for higher orders — the remark art. 15 grants. Terminus ante quem: the approbation for t. VII and VIII, dated July 1780 and signed by Condorcet, printed in t. VII.",
    ours:
      "The identification of the memoir, and the bracket. The printing date of the 1777 pars prior was not checked (the archive.org copies give 1777 and 1778 in their metadata). The heading of the memoir is legible in the OCR only as « Auctore » followed by a garbled name, and the table of the volume, in the OCR, sets it under a dash after Euler; the attribution to Lexell rests on art. 15 itself and on the match of content, and should be checked on the page image. The leaves of the Appendice carry no date.",
    literature: [
      'Acta Academiae Scientiarum Imperialis Petropolitanae pro anno 1777, pars prior, archive.org actaacademiaesci01impe (OCR) — read: table of Mathematica (p. 61) and the opening sections of the memoir. Pars posterior (actaacademiaesci02impe) searched for Lexell: astronomical memoirs only.',
      'Opuscules mathématiques t. VII (1780), archive.org OCR — read: the approbation of July 1780; § III art. 15, pp. 382–383.',
      'Not searched: the Euler and Lexell bibliographies (Eneström index; the Euler Archive) to rule out that the memoir is Euler\'s; the d\'Alembert–Lagrange and d\'Alembert–Lexell correspondence (Passeron, Inventaire analytique, 2009).',
    ],
    status: 'candidate',
    settle:
      'Open the page image of the Acta for 1777, pars prior, p. 61, and read the author line; then the d\'Alembert correspondence inventory for a letter that mentions Lexell\'s memoir, which could narrow the bracket.',
  },
  // Français 22519 — find-novelty pass, 8 December 2026, Opus 5.5 (claude-opus-5-5),
  // the model that wrote fr-22519.modern.tex. Read: the six batch transcriptions and the
  // modernised reading (batches 4–6 through their headers and the reading's account of
  // them). Web-search-engine scraping was refused by the session's permission classifier;
  // searches went through archive.org, Open Library search-inside, HAL, Persée, Crossref,
  // Gallica SRU and the BnF notice. Charbonneau's catalogue could not be located online.
  {
    id: 'fr-22519-ink-series-is-foliation',
    cote: 'fr-22519',
    pages: 'views 4–102 (ink numbers 1–73)',
    kind: 'codicological',
    claim:
      "The large ink numbers at the top right of the rectos of Français 22519, 1 (view 4) to 73 (view 102), are the foliation the literature cites: the BnF notice gives the volume « 73 feuillets », and Grattan-Guinness 1972 cites it as « BN MFF 22519/23-33 », « 22519/50 » and « 22519/70-73 ». Those three citations fall on views 35–46, 69 and 98–102. The literature searched gives folios only, never views.",
    basis:
      "The transcriptions read the series as one number a leaf, rectos only, through all hands: 1–10 (views 4–20), 11–27 (views 21–39, absent on 32, 34, 40), 28–35 (views 41–48), 44–54 and 56 (views 61–79), 57–71 (views 81–99), 72–73 (views 101–102). The checks are exact. Grattan-Guinness puts φ(x + y√−1) − φ(x − y√−1) on f. 50, and view 69, numbered « 50. », carries « z = φ(x+y√−1) − φ(x−y√−1) » in its margin. He puts notes on the sine-series coefficients on ff. 70–73, and views 98–102, numbered 70 to 73, hold the cosine-coefficient quotients and the sheets « N.o 1 » and « N.o 2 » (the sine-series system).",
    ours:
      "The folio-to-view concordance. Three numbers were not read: « 5 » on view 12 is a blotted mark, « 39 » is not seen (view 55 carries « M... 60 » in another hand), and « 55 » is not seen (views 77–78, a leaf with no visible number). The transcriptions follow project practice and write no \\folio{} for an ink series. This entry argues that this volume is an exception and does not change that.",
    literature: [
      'BnF, Archives et manuscrits, notice of Français 22519 (ark:/12148/cc52274p/cd0e376): « XIX Recherches de géométrie. 73 feuillets », microfilm MF 34981. Read 8 December 2026. No content description and no bibliography.',
      "I. Grattan-Guinness (with J. R. Ravetz), Joseph Fourier 1768–1830 (MIT Press, 1972), archive.org josephfourier17600ivor: a lending-only item, NOT read. Only Open Library's public search-inside snippets were seen, on 8 December 2026. They show « BN MFF 22519/ 23-33 deals with the curvature of lines », « BN MFF 22519 contains many sheets of calculation, mostly concerned with this method of determining the coefficients », « φ(x+y√−1) − φ(x−y√−1) in 22519/50 », « notes on the calculation of (9.14) may be found in BN MFF 22519/70-73 » and, in the list of manuscripts, « 22519. Principles of geometry; notes on trigonometric series. 73 folios. »",
      'L. Charbonneau, Catalogue des manuscrits de Joseph Fourier (1993/94). NOT found: Crossref returned nothing, the OpenAlex search was paused, Numdam search failed (HTTP 400/404), and HAL returned nothing. Not read.',
    ],
    status: 'candidate',
    settle:
      "Open Grattan-Guinness 1972 at the three citations, and Charbonneau's catalogue at Fr 22519. If either gives views, or a concordance of folios to the Gallica views, this becomes `matched`. One thing to check in Grattan-Guinness: his range 23–33 for « the curvature of lines » runs one leaf past the curve notes, which end at « 32. » (view 45); f. 33 (view 46) is the first sheet of the cosine-coefficient calculations. That is either a loose range or a sign that his numbering differs by one somewhere.",
  },
  {
    id: 'fr-22519-calculations-are-theorie-drafts',
    cote: 'fr-22519',
    pages: 'views 46–102 (ff. 33–73)',
    kind: 'codicological',
    claim:
      "The calculation leaves of Français 22519 are working drafts for passages printed in Fourier's Théorie analytique de la chaleur (1822) and, as Grattan-Guinness 1972 records, for his 1807 memoir. They cover the cosine coefficients of 1 = a cos y + b cos 3y + … (art. 171–181), the sine series of an odd function (art. 207–209) and heat exchanged between n disjoint masses in a row (Chap. IV, sect. II, art. 247–266). Grattan-Guinness already says that the volume holds many sheets on this method, so the identification itself is not new.",
    basis:
      "View 46 (f. 33) writes the same seven equations in a … g up to 13¹² as Théorie art. 172 (pp. 169–170). It then eliminates g with the factors (13² − k²), and then f with (11² − k²), as art. 172–174 do; the result is the product that art. 173 evaluates by Wallis's theorem (view 68 writes Wallis's product). View 61 has the slab of art. 163–171 and the series of art. 181, π/(2√2) = 1 + 1/3 − 1/5 − 1/7 + …. Views 101–102, « N.o 1 » and « N.o 2 », set out the system A = a + 2b + 3c + …, B = a + 2³b + … of art. 207. They write the reductions a_{n−1} = a_n(n² − 1), b_{n−1} = b_n(n² − 2²), … of art. 208, and the alternating sum A − BΠ₁ + CΠ₂ − … of products of inverse squares of art. 209 (P, Q, R in print). The vessel leaves (views 50, 83–90, 95, 97) use the printed notation: view 83 has q + 2 = 2 cos u and q = −2 Sin V u, where art. 250–261 print q + 2 = 2 cos u and q = −2 sin. vers. u.",
    ours:
      "The match article by article, view by view, done here against the 1822 text. The reading's recomputations and the errors it notes on the leaves are also ours: π/8 for π/4 on view 67, the three-vessel modes of view 95, and the system in consecutive powers (views 69, 77), which has no limit. Nothing is dated: the Republican month names on view 67 carry no year, and the leaves may come before or after 1807.",
    literature: [
      "Fourier, Théorie analytique de la chaleur (Paris, 1822), archive.org thorieanalytiq00four, full OCR read on 8 December 2026 at art. 171–181 (pp. 167–180), 207–209 (pp. 210–219) and 247–266 (Chap. IV, sect. II, pp. 282–310), and at the table of contents.",
      "Grattan-Guinness 1972, seen only in Open Library search-inside snippets (lending-only item, NOT read): « BN MFF 22519 contains many sheets of calculation, mostly concerned with this method of determining the coefficients » and « notes on the calculation of (9.14) may be found in BN MFF 22519/70-73 ». His (9.14) is not seen; it is presumably the 1807 memoir's equation for the sine coefficients.",
      'NOT read: Herivel, Joseph Fourier: the man and the physicist (1975), archive.org josephfourierman0000heri, lending-only; Dhombres and Robert, Fourier (1998), not online; Charbonneau 1993/94, not located.',
    ],
    status: 'matched',
    settle:
      "Settled in substance: Grattan-Guinness ties the volume's calculations to the coefficient method and ff. 70–73 to (9.14). What would remain open is whether he, or Charbonneau, matches the vessel leaves (views 50, 73–75, 81–90, 95–97) and the slab (view 61) to the 1807 memoir. If neither does, the view concordance with the Théorie can go on the site as this edition's description, not as a finding.",
  },
  {
    id: 'fr-22519-fourier-polar-developable-theorem',
    cote: 'fr-22519',
    pages: 'views 35–39 (ff. 23–27); also 12–16, 41–45',
    kind: 'codicological',
    claim:
      "Views 35–39 of Français 22519 set out in writing the theorem that nineteenth-century geometers name after Fourier. The curve and the edge of regression of its polar developable exchange their two flexions: one's angle of contingence is the other's angle between osculating planes. Lancret printed the theorem in 1805 as Fourier's and « alors inédit »; Saint-Venant 1845 says Fourier « a communiqué verbalement » it to Lancret. Grattan-Guinness 1972 already cites these leaves (22519/23–33, « the curvature of lines »), so the leaves are not unknown.",
    basis:
      "View 38 compares « les flexions de la proposée avec celles de la ligne qui est le lieu des centres sphériques ». It concludes « ainsi ces deux courbes n'ont fait qu'échanger leurs flexions ». It adds that the second such edge has the flexions of the curve and that its elements are parallel to the curve's; view 39 says the flexions appear « alternativement dans l'ordre direct et dans l'ordre renversé ». View 37 cites Monge's memoir « lu à l'académie des sciences de paris en 1771 » for the polar developable and the centres of the osculating spheres. The vocabulary « première » and « seconde flexion » is Lancret's, as Chasles reports it.",
    ours:
      "The match with the theorem as Chasles, Saint-Venant and Serret state it, and the modern reading (curvature and torsion exchanged, provided neither vanishes). Views 35–40 are in a fourth hand, a regular cursive that the transcriptions do not attribute. The leaves could therefore be a copy, and nothing here says that Fourier wrote them or when. In one sentence of view 38 the order of the interlined words is uncertain, but the conclusion is not.",
    literature: [
      "Chasles, Rapport sur les progrès de la géométrie (1870), archive.org rapportsurlespro00chasuoft, OCR read: § III, Lancret. Lancret's 1802 memoir (read 6 floréal an X, Savants étrangers t. I, 1805) recalls « ce beau théorème de Fourier, alors inédit »: the first flexion of the involute equals the second flexion of the « développée par le plan », and conversely.",
      "Saint-Venant, Mémoire sur les lignes courbes non planes (1845), archive.org mmoiresurleslig00saingoog, OCR read: Fourier « a communiqué verbalement à Lancret une propriété intéressante, mais souvent mal énoncée » of the edge of regression of the polar surface. Saint-Venant also observes that the reciprocity holds for the angles and not for the radii.",
      "P. Serret, Théorie nouvelle géométrique et mécanique des lignes à double courbure (1860), archive.org thorienouvelleg00serrgoog, OCR read at pp. 17–19. The table of contents has « théorème de Fourier »; the text states the exchange of angles of contingence and torsion and marks it « (Fourier.) ».",
      "Séances des écoles normales, Débats, t. I (new edition, 1800), archive.org bub_gb_PUKBXDdlgSgC, OCR read at pp. 148–150. Fourier asks Monge about the developable surfaces and the memoir Monge had written on them (« 17[7]1 », OCR doubtful); Monge describes the developable formed by the successive normal planes of a curve of double curvature.",
      "Grattan-Guinness 1972, search-inside snippets only (NOT read): Fourier's interest in curvature dated « first at Monge's early meetings at the Ecole Normale. [See 1800a. The early (?) manuscript BN MFF 22519/ 23-33 deals with the curvature of lines.] ». His index gives Lancret at pp. 22–23.",
      "NOT read: Lancret, « Mémoire sur les courbes à double courbure », Savants étrangers t. I (1805), pp. 416–454 (not found in OCR; Coolidge, A history of geometrical methods, cites p. 419 for the credit to Fourier, seen in a snippet); Dhombres and Robert 1998.",
    ],
    status: 'matched',
    settle:
      "Matched: Grattan-Guinness cites these folios. The one point worth a look is whether he or Dhombres and Robert identify ff. 23–27 as Fourier's own statement of the theorem Lancret printed, which would close the entry. It would also be worth comparing Lancret's p. 419 wording with view 38 to see whether the leaves are Fourier's draft, a copy, or written after Lancret.",
  },
  {
    id: 'fr-22519-geometry-as-limit-of-spherical',
    cote: 'fr-22519',
    pages: 'views 8, 10, 18–34 (ff. 3–22)',
    kind: 'mathematical',
    claim:
      "Fourier's printed definitions of 1795 (École normale, Débats) define the plane as the points equidistant from two points and the straight line as the points equidistant from three. The leaves on the « Principes de la géométrie » in Français 22519 carry that programme further than the literature searched records. They define a curve's length as the limit of inscribed polygons under repeated bisection and prove from it that the straight line is the shortest, with the triangle inequality explicitly not resting on that property. They also propose to found plane and solid geometry as the limit of spherical geometry as the radius grows without bound, with the square and the cube obtained as limits.",
    basis:
      "Views 18–20 and 27–30, a fair copy corrected by the small hand, say « il est nécessaire d'introduire cette notion de limite dès l'origine même de la géométrie des courbes »; the triangle inequality is said to be « nullement fondée sur la propriété qu'a la ligne droite d'être la plus courte », and the proof ends « q.e.d. ». The plane is defined on view 8 (draft) and view 27 (copy). The straight line, view 8 and view 28, is the locus in a plane of points equidistant from two points of that plane; this is not the three-point definition of 1795. View 31 carries a later pencil title, « Elements de géométrie plane fondés sur la géométrie sphérique », and builds a regular spherical quadrilateral, scaled to chord 1, whose limit « nous appellerons ligne droite ». View 33 says « Toutes les propositions de la géométrie plane se déduisent ainsi des propositions correspondantes de la géométrie sphérique » and gets the cube as the limit of « figures de six faces ». View 34 admits « il est incertain si l'on trouveroit la même limite en prenant d'autres valeurs initiales ».",
    ours:
      "The modern names: rectifiable curve, perpendicular bisector plane and horosphere; the horosphere is offered only as a name to search, and the leaves mention neither it nor the parallel postulate. Ours too is the critique that the construction presupposes Euclidean space, and the observation that the leaves seem to answer the Débats objections (Monge: too complicated; Debrun: distance presupposes the line). The leaves define equidistance by superposition « indépendante de la nature des lignes », but reading this as a reply to Debrun is interpretation. The attribution is the volume's title only. The leaves are in at least three hands: a rapid draft hand, a copyist's ronde, and a small correcting hand. The drafts of views 31–34 are hard to read and have many \\uncertain{} words, though not in the sentences quoted.",
    literature: [
      "Séances des écoles normales, Débats, t. I (new edition, 1800), archive.org bub_gb_PUKBXDdlgSgC, OCR read at pp. 28–34, first séance of descriptive geometry (11 pluviôse [an III]). Fourier proposes plane = equidistant from two points, line = equidistant from three, circle = at a given distance from two; Monge answers that the definition is rigorous but not simple; Bénoni-Debrun objects that it begs the notion of distance. There is no definition of length, no limit and no spherical construction.",
      "Grattan-Guinness 1972, search-inside snippets only (NOT read): the list of manuscripts calls the volume « Principles of geometry; notes on trigonometric series. 73 folios. » No snippet showed a discussion of ff. 3–22, and searches for « spherical geometry », « definition of the straight line » and « equidistant from » did not return those pages.",
      "Persée, searched 8 December 2026 for Fourier + « ligne droite » + « école normale »: J. Dhombres, « L'enseignement des mathématiques par la “méthode révolutionnaire” », Revue d'histoire des sciences 33 (1980) is reported in the search result to mention the Monge–Fourier exchange on the straight line. It was seen only in the search result, NOT read. No result concerns Fourier's geometry manuscripts. HAL (API) returned nothing for Fourier with « géométrie sphérique », « ligne droite » or « 22519 ».",
      "Fourier to Bonard, letters printed in the Bulletin de la Société des sciences historiques et naturelles de l'Yonne 12 (1858), archive.org bulletindelasoci12yonn, OCR searched: an early interest in « certaines propositions d'Euclide », and, on 29 brumaire an X, « l'étude de la géométrie; je n'ai … publié aucune de mes recherches ». Nothing specific to these leaves.",
      'NOT read: Dhombres and Robert, Fourier (1998), the place where this claim most likely fails; Herivel 1975; Charbonneau 1993/94; Dhombres (ed.), L\'École normale de l\'an III. Leçons de mathématiques (1992). The BnF notice of Français 22521, « Théorie des parallèles et statique », suggests a companion volume that was not looked at.',
    ],
    status: 'candidate',
    settle:
      "Read Dhombres and Robert 1998 on Fourier and the foundations of geometry, and Grattan-Guinness 1972 wherever he cites 22519 below f. 23. If either describes the length-as-limit argument or the spherical-limit construction, this becomes `matched`. If neither does, open Français 22521, « Théorie des parallèles », before saying anything: the spherical-limit programme may be developed or dropped there.",
  },
  // fr-12358 — Français 12358, first harvest, 8 December 2026, on claude-opus-5-5,
  // the model that wrote transcripts/fr-12358/fr-12358.modern.tex. All five batches
  // and the reading were read first (batch 1 and the reading whole; batches 2–5
  // through their headers, every \marginal, statement, « N^a » note and the notes
  // on numbers). Search conditions: requests sent with the User-Agent
  // « germain-project-bibcheck ». Reached and searched: the BnF OAI records and
  // Archives et manuscrits notices of Fr 12358 (cc43549t) and Fr 24256 (cc531046);
  // Gallica full-text search (services/ContentSearch) and page OCR (texteBrut) of the
  // Harmonie universelle t. I (bpt6k5471093v) and of La vérité des sciences (1625,
  // bpt6k8704603v); on archive.org, the OCR of the same Harmonie (Google scan of the
  // Gallica copy, bub_gal_ark_12148_bpt6k5471093v), of the Harmonicorum libri
  // (fmarinimersennio00mers) and of de Waard, Correspondance t. V
  // (correspondancedu0005paul); E. Coumet, « Mersenne : dénombrements, répertoires,
  // numérotations de permutations », Mathématiques et sciences humaines 38 (1972),
  // 5–37, PDF on Numdam (MSH_1972__38__5_0); HAL and Crossref searches. Refused, and
  // not attempted further: Persée (an « altcha » challenge on the PDF of Beaulieu,
  // « Découverte d'un livre de Mersenne », RHS 1982) and OpenEdition Books (an
  // « Anubis » challenge on the 2016 reprint of Coumet 1972, books.pufc.13808).
  // Paywalled and NOT read: Knobloch 1974 (Sudhoffs Archiv 58) and 2002 (in
  // Mathematics and Music, Springer), Coumet's 1968 thesis (published by the PUFC,
  // HAL hal-02331178, no file). Old OCR was searched, so a figure it mangled can be
  // missed; where a number is cited below from print, the Gallica OCR and the
  // archive.org OCR agree on it unless said otherwise.
  {
    id: 'fr-12358-octave-propositions-fr-24256',
    cote: 'fr-12358',
    pages: 'views 81–96 (with v. 50 and v. 51)',
    kind: 'codicological',
    claim:
      "The eight propositions on the 40320 chants of the octave in Français 12358 (views 81–96) are a copy of the propositions that frame the table of Français 24256, Mersenne's « gros volume » of all permutations of eight notes. Coumet (1972) described Fr 24256, gave the titles and folios of its eight propositions and printed parts of props. 3, 4, 6 and 7; neither he nor de Waard (t. V) cites Fr 12358, which would be a second witness to the text, the only one for props. 1, 2, 5 and 8 in full.",
    basis:
      "The titles of the copy's props. I–VIII agree with the eight titles Coumet prints from Fr 24256, in the same order, including prop. VIII's « table des combinations ou varietez de 64 choses ». The copy's prop. III works the example Coumet quotes from Fr 24256: the chant that is « le 13706 » of the 40320. At view 84, between prop. II and prop. III, the copy writes « Icy se debuoient escrire en nottes de musique les 40320 chants de l'octaue », then a sentence in the third person: « le R. pere mersenne a fait escrire tous lesds. 40320 chants en 168 feuilles de papier », 240 to the sheet, 60 to the page, 12 lines of 5. In Fr 24256 the table stands at exactly that place, between props. 2 and 3, ff. 3v–339v (Coumet). The copy's figures give 40320/60 = 672 pages = 168 sheets of 4 pages = 336 leaves, and ff. 3v–339v are 673 pages. Prop. VIII ends « Lade. table se trouuera a la page », the number left blank. Fr 24256 has 353 leaves (BnF), the table of 64 at ff. 348r–349r (Coumet). The copy's prop. VIII cites only the « 3 liure de la verité des sciences », which is the clue Coumet uses to date Fr 24256 before the 1636 books.",
    ours:
      "The identification of views 81–96 with the text of Fr 24256, made from Coumet's titles and extracts and from the arithmetic of the layout. Nobody here has opened Fr 24256 (it is on Gallica, btv1b52511806q, 726 views), so the identity of the text, and the 60 chants to a page, are inferred, not collated. « debuoient » at view 84 is read with doubt. The copy names no source for these pages; view 50's « liure des varietez de l'octaue » is printed text of the Harmonie (see fr-12358-follows-the-1636-prints), not the copyist's.",
    literature: [
      "Coumet, « Mersenne : dénombrements, répertoires, numérotations de permutations », Mathématiques et sciences humaines 38 (1972), 5–37, Numdam PDF — read in full text: the appendix « Le manuscrit des chants de 8 notes » (pp. 32–35) identifies the « livre des varietez de l'Octave » of the Harmonie universelle with Fr 24256 (ex Minimes 19), gives the eight propositions' titles with folios (table ff. 3v–339v; prop. 3 ff. 340r–341r; prop. 4 ff. 341v–343r; prop. 5 f. 344; prop. 6 ff. 345r–346v; prop. 7 ff. 347v–348v; table of 64 ff. 348r–349r), prints extracts of props. 3, 4, 6, 7 and analyses the 13706 example (§ E). The searchable text has no « 12358 », no « 12357 », no « 3819 ».",
      "de Waard, Correspondance du P. Marin Mersenne, t. V (1959), archive.org full text — read at pp. 138–139: identifies the « gros volume manuscrit » of Mersenne's annotated Harmonie with Fr 24256 (« manuscrit de 353 pages, provenant des Minimes ») and cites the Harmonicorum libri for the « 168 papyri foliis ». No « 12358 » or « 3819 » in the volume.",
      "Mersenne, Harmonicorum libri (1636), Lib. VII, prop. 6, p. 123, archive.org OCR — read: the 40320 permutations « quam 168 papyri foliis complexus sum, a me facile impetrabit ». The 168 sheets are therefore in print; the 240/60/12×5 layout and the third-person sentence of view 84 were not found in the Harmonicorum or in the Harmonie universelle t. I (searched for « 168 », « feuilles », « rames », « 40320 »).",
      "BnF OAI record and Archives et manuscrits notice of Fr 24256 (cc531046) — read: 353 feuillets, songs added at ff. 351–353; nothing on the propositions. BnF notice of Fr 12358 (cc43549t) — read: no reference to Fr 24256.",
      "HAL (« 12358 » AND Mersenne; « 24256 » AND Mersenne) and Crossref (Mersenne combinatorics) — nothing citing Fr 12358.",
      "NOT read: Knobloch, « Marin Mersennes Beiträge zur Kombinatorik », Sudhoffs Archiv 58 (1974), and « The Sounding Algebra » (2002); Coumet's 1968 thesis (Œuvres d'Ernest Coumet, PUFC); the 2016 OpenEdition reprint of Coumet 1972 (bot challenge). Any of these may cite Fr 12358 as a copy of Fr 24256.",
    ],
    status: 'candidate',
    settle:
      "Open Fr 24256 on Gallica at ff. 1r–3v and 340r–349r and read them against views 81–96: if the text is the same, the copy is identified; note in particular whether f. 3r carries a sentence like « Icy se debuoient escrire » (then the copy's exemplar was not Fr 24256 itself) and how many chants stand on a page of the table. Then look in Knobloch 1974 and Coumet's thesis for « 12358 » or « Suppl. fr. 3819 »; a mention there makes the entry matched.",
  },
  {
    id: 'fr-12358-follows-the-1636-prints',
    cote: 'fr-12358',
    pages: 'views 7–71',
    kind: 'codicological',
    claim:
      "The extracts of views 7–71 follow the printed books, not an earlier state of the « livre des chants »: their proposition numbers and statements are those of the Harmonie universelle (1636), Livre premier de la voix and Livre second des chants, of the Harmonicorum libri VII, and of La vérité des sciences (1625), and several numbers the modernised reading corrects as the copyist's slips are the printed book's own errors. The copy is not cited in the literature searched, so this relation is unrecorded.",
    basis:
      "Numbers and statements agree with the printed table of contents and text of the Harmonie, t. I: Livre second des chants XIII–XVI at pp. 136, 140, 141, 142, with near-verbatim text (the prop. XIII preamble, the 14-note chant and SRQPQSSTXQRQPO, Psalm 72, « Musique », ELIVD = 1037128, the Psalm 138 numbers); IX (720 chants of six notes, p. 110, the copy's statement being the printed body's, not its table of contents), XI, XII, XVI, XVII, XVIII, XX (the duo), XXI (the best of the 24 chants of the fourth). Livre de la voix VII, XII, XLIII, XLVI, XLVII agree; the preface prints 8877690. Errors in print that the copy repeats: in Livre de la voix prop. XLVII, table C ends 758500000 and table D 38910400000, the « inutiles » of D are only 7600 and 115400, and the text says « 37 bilions » (Gallica OCR, view 397); in Livre second des chants XIV the « sanctorum » number is 9367645904, ten digits (view 470); in the Harmonicorum VII, p. 123, the number of permutations is misprinted 40302 (Coumet 1972, p. 33, n. 1), which the copy writes in the line, strikes, and corrects to 40320 in the margin (view 51). La vérité des sciences prints the doubling « 16777168 lequel est le double de 8388584 » (Gallica OCR, view 582), which is what views 49–50 copy and what the copyist's margins object to (« Je n'approuue pas cest article », « Je doubte de la verité de ceste proposition »). The copy's own slips, by contrast: « canticum » 7662611433 where the print has 7662611473 (view 470). Departures from the print: the copy calls « Propos. 2 du 1er liure de la voix » the printed Prop. L (p. 75, « langue naturelle »); where the print sends the reader to the « 6 proposition » for the table and the system, and says « la troisiesme proposition » for the 151351200 variations, the copy writes « 12me », « 13me » and « viijme ».",
    ours:
      "The collation, done here against OCR only, and its consequence for the edition: the modernised reading's footnotes on tables C and D, on « trente sept billions », on « sanctorum » and on the struck 40302 should say that the error is in print and was copied, not made by the copyist. The ink number at view 51 is read « 40302 » or « 40305 ». The copy's cross-references are read as the copyist's corrections of the print; that they come from another state of the text is not excluded, only unsupported. The factorial table of view 48 (wrong from 39!) could not be collated: the OCR of the printed table of 23! to 64! in Livre second des chants prop. VIII is unreadable.",
    literature: [
      "Mersenne, Harmonie universelle, t. I (1636), Gallica bpt6k5471093v — searched in Gallica's OCR (views 328, 397, 470, 471 read) and in the archive.org OCR (tables of propositions of the Livre de la voix and the Livre second des chants, and the bodies of the propositions cited above).",
      "Mersenne, Harmonicorum libri (1636), Lib. VII, archive.org OCR — searched for props. 5–7 and the 168 sheets.",
      "Mersenne, La vérité des sciences (1625), Gallica bpt6k8704603v — OCR of views 579–583 read (23 letters, 8388584, 16777168).",
      "BnF notice of Fr 12358 (cc43549t) and OAI record — read: old shelfmark « Supplément français 3819 » (settling the last digit the transcription read with doubt), 44 feuillets, and « Même écriture que celle du volume précédent », i.e. the hand of Fr 12357, the copy of Mersenne's notes in his annotated Harmonie (see fr-12357-copy-of-annotations). Nothing on the sources of the extracts.",
      "Coumet 1972 (Numdam) — read: discusses the printed combinatorics of all three books and La vérité des sciences pp. 539–550 (after Clavius), without citing Fr 12358; no mention of the 16777168 doubling.",
      "de Waard, Correspondance t. V, archive.org — no « 12358 ».",
      "NOT read: Knobloch 1974 and 2002; Coumet's thesis; the 1963 CNRS facsimile's introduction (Lesure); Fabbri, « Genesis of Mersenne's Harmonie universelle: the manuscript Livre de la nature des sons », Nuncius 2007, the place where an earlier state of the books would be discussed.",
    ],
    status: 'candidate',
    settle:
      "Collate on the page images of the 1636 Harmonie (Gallica) the five printed readings quoted here (views 397, 470, 471 and the « Propos. 2 » / Prop. L heading), and Harmonicorum p. 123 for 40302. If the print has them, the reading's footnotes should be amended. Then check Fabbri 2007 for any manuscript state of the Livre de la voix in which the « langue naturelle » proposition is No. 2; if there is one, the copy's « Propos. 2 » becomes evidence of that state rather than a slip.",
  },
  {
    id: 'fr-12358-ink-foliation',
    cote: 'fr-12358',
    pages: 'views 5–95 (ff. 1–44)',
    kind: 'codicological',
    claim:
      "In Français 12358 the thin ink figure at the top right of each recto, 1 (view 5) to 44 (view 95), is the volume's foliation: it counts the table sheets as leaves, its ff. 33–36 are the blank views 73–80, and it ends at 44, as the 1894 certificate (« Volume de 44 Feuillets / les Feuillets 33–36 sont blancs ») and the BnF record (44 feuillets) say. No printed citation of the volume by folio was found to test it.",
    basis:
      "The batch transcriptions read one ink number per recto: 1 (v. 5), 2 (v. 9), 3 (v. 11), 4 (v. 13), 5 (slip, v. 15), 6 (v. 17), 8 (v. 21) … 17 (v. 41) … 23 (v. 53) … 31 with « 32 » beside it (v. 69), 32 (v. 71), 38 (v. 83), 44 (v. 95); the batch headers give the full run. Views 72–80 are blank, as the certificate says of ff. 33–36. A « (7 » at the end of a heading on the slip of view 19 is probably f. 7. The « 328 » of view 9 is another series.",
    ours:
      "The concordance of views and folios, from the transcriptions' reading of the ink figures. The transcriptions wrote no \\folio{} because the series is ink; a human look at views 19 and 69 is needed before folios are used.",
    literature: [
      "BnF OAI record oai:bnf.fr:gallica/ark:/12148/btv1b525185132 and notice cc43549t — read: « 44 feuillets », no folio for any piece.",
      "de Waard, Correspondance t. V; Coumet 1972 — no citation of Fr 12358, by folio or otherwise.",
    ],
    status: 'candidate',
    settle:
      "Look at views 19 and 69 to settle the « (7 » and the doubled « 31/32 »; the \\folio{} marks can then be written. The entry becomes matched if any printed source cites Fr 12358 by folio consistently with this series.",
  },
  // NAF 10556 — /find-novelty, 10 December 2026, on claude-opus-5-5 (Opus 5.5), the
  // model that wrote transcripts/naf-10556/naf-10556.modern.tex. The reading and the
  // thirteen batches were read; the batches were searched for every note on
  // foliation, pencil references and dates rather than reread line by line. Search
  // conditions: the WebSearch tool is denied in this session, the Google Books API
  // answered 429 (quota), HathiTrust full-text search answered 403, OpenAlex gave
  // nothing relevant. Read in full-text OCR on archive.org: Tannery and Henry,
  // Œuvres de Fermat t. I (oeuvresdefermat01ferm), II (oeuvresdefermat02ferm), III
  // (oeuvresdefermat03ferm), IV (oeuvresdefermatp04ferm); Adam–Tannery I, II, III, IV,
  // V and XII (oeuvresdedescart01desc, …02desc, …03desc, oeuvresdedesca04desc,
  // oeuvresdedescart05desc, uvresdedescartes12desc); Galileo, Opere, Edizione
  // nazionale t. IV, 1894 (agh6462.0004.001.umich.edu); Carli and Favaro, Bibliografia
  // Galileiana, 1896 (bibliografiagal00boffgoog). Read on the BnF site: the Archives
  // et manuscrits notice cc5001v. NOT read: de Waard's Correspondance du P. Marin
  // Mersenne for 1637–1644 (only t. V, 1635, is on archive.org); Narducci's Catalogo
  // di manoscritti ora posseduti da D. Baldassarre Boncompagni (2nd ed., Rome 1892),
  // n° 587, which is this volume; Drake's work on the Discorso. No Gallica image was
  // looked at.
  {
    id: 'naf-10556-fermat-manuscript-b',
    cote: 'naf-10556',
    pages: 'views 5–67 (ff. 2r–30r)',
    kind: 'codicological',
    claim:
      "NAF 10556 is the « manuscrit Vicq-d'Azyr-Boncompagni », source B of the Tannery–Henry Œuvres de Fermat, which describe its Fermat part piece by piece with folios (t. I, 1891, pp. xxvii–xxx); their folios agree with the ink foliation the transcriptions read, so every piece they cite can now be found at a Gallica view.",
    basis:
      "The volume's title (« Manuscrit Vicq d'Azyr ») and the BnF notice (provenance Vicq d'Azyr, Libri, Manzoni, Boncompagni, n° 587 of the 1892 Boncompagni catalogue; bibliography: Œuvres de Fermat t. I). Tannery–Henry's list of thirty-two pieces runs from « F° 2r° Extraict d'une lettre … à M. de Roberval pour la quadrature de la parabole » to « F° 29v° Lettre de Mons. Pujos au père Mersenne »; on the leaves these are view 5 (f. 2r, the Roberval extract) and views 66–67 (ff. 29v–30r, Pujos). Intermediate checks: Tannery–Henry's pieces 21–22 are at « F° 22 » with suffixes the OCR mangles, matching the inserted ff. 22 bis and 22 ter (views 49, 51); F° 26v° « Lettre de Mr Fermat » is view 60; F° 28r° « Frenicle respond » and the Mersenne–Saint-Martin copy are view 63. Tannery–Henry say the first page carries a quire number « 2 » at its foot, proof of a lost earlier quire; batch 1 records « au pied, à gauche, un petit « 2 » » on view 5. They describe the hand as « serrée et peu lisible », which the transcriptions' many \\ill{} on views 5–6 bear out.",
    ours:
      "The folio-to-view concordance (folio 2r = view 5, 3r = 7, 3 bis = 9, … 19r = 41, 22 bis = 49, 22 ter = 51, 23r = 53, … 28r = 63, 30r = 67), from the \\folio{} marks of batches 1–4. Nothing of the texts is claimed as new: Tannery–Henry printed from B every piece not otherwise known, and say so. Two small differences with their description are left open: they speak of foliation « au crayon », the transcriptions of an ink foliation doubled in blue pencil; and the pencilled « inéd. » / « Med » marks on views 22–60 sit beside pieces Tannery–Henry printed as unpublished, which suggests, without proving it, that the marks are theirs.",
    literature: [
      "Tannery and Henry, Œuvres de Fermat t. I (1891), Avertissement § VII « Le manuscrit Vicq-d'Azyr-Boncompagni », pp. xxvii–xxx — read (archive.org OCR): binding, spine title, Arbogast's note, three quires of 8, 12 and 12 leaves, the lost first quire, the list of pieces 1–32 with folios and their numbers in the Correspondance.",
      "Tannery and Henry, Œuvres de Fermat t. II (1894), p. 187 n. 2 (a fragment printed « d'après l'extrait de la Lettre du 1er avril 1640, que contient le manuscrit Vicq-d'Azyr-Boncompagni ») and p. 218 n. 2 (« MS. B, f° 29 v° … lettre inédite de Pujos ») — read; t. III, list of sigla for the sources, « B Manuscrit Vicq d'Azyr, appartenant au prince Boncompagni » — read.",
      "BnF Archives et manuscrits, notice cc5001v (NAF 10556) — read: three parts (F. 1 Fermat, F. 34 Descartes, F. 56 Galileo), 115 f., provenance and the single bibliographical reference to Œuvres de Fermat t. I.",
    ],
    status: 'matched',
    settle:
      "Nothing to settle on the identification. For the concordance, a person checking views 5, 49, 51, 60 and 66 against Tannery–Henry's folio list confirms it; the reading's footnotes can then cite Tannery–Henry's piece numbers and Correspondance numbers.",
  },
  {
    id: 'naf-10556-descartes-copie-boncompagni',
    cote: 'naf-10556',
    pages: 'views 75–108 (ff. 34r–50v)',
    kind: 'codicological',
    claim:
      "The copies « de Mr descartes au pere Mersenne » of NAF 10556 are the « Copie Boncompagni » of Adam–Tannery, who list them (fifteen letters, ff. 34–50) and print several from it; the reading's dating of the sixth copy to « 163[4?] » should give way to Adam–Tannery's 30 April 1639.",
    basis:
      "Adam–Tannery II, Avertissement, pp. xi–xiv, table of the letters « qui se trouvent dans la Copie Boncompagni et y occupent les feuillets 34 à 50 », in the order of the copy, with their Clerselier, La Hire and Poirier numbers; Adam–Tannery II and III print texts « de la Copie Boncompagni » at f° 34v, 40, 41v, 47r, 48v, 49v and 50r, which are views 76, 87, 90, 101, 104, 106 and 107 in the ink foliation. The table's fifth letter is dated 30 April 1639 (Clerselier III, 84; La Hire 23); the copy's heading reads « du xxx Auril 163\\uncertain{4} » (batch 5) and its content — the « perspectiue curieuse », Morin's and Hardy's books, Bourdin's theses — fits 1639.",
    ours:
      "The view concordance; the matching of the reading's sixteen copies to Adam–Tannery's fifteen, which holds if their third entry (undated, « [Avril ou juin 1638] », Clerselier III, LIX and LX, as far as the OCR can be read) covers the copy's third and fourth letters, the copyist having numbered the « Responce aux questions numeriques … de Ste Croix » separately (« 4e Lettre »). The 1639 date is Adam–Tannery's; the reading's doubtful last digit is the edition's error. The copy's « 16e may 1634 » against the autograph's « 15 May 1634 » (Adam–Tannery I, letter LIV) is a copyist's or reader's slip and is not claimed as anything.",
    literature: [
      "Adam and Tannery, Œuvres de Descartes t. II (1898), Avertissement §§ I–II (the Boncompagni copy at pp. xi–xiv) — read (archive.org OCR): Vicq d'Azyr and Poirier's inventory of 1794, Arbogast's note on the cover, the « Au Citoyen Mauduyt » inscription, the table of the Boncompagni letters; Tannery's remark that the choice and order of the letters seem random.",
      "Adam and Tannery t. I (1897), table of the La Hire collection (entries marked « Rome, Boncompagni, copie ») and letter LIV — read; t. III (1899), letter CCXXVIII, « Texte de la Copie Boncompagni, f° 34 v° », with the remark that the Institut's copy, collated on the original, lets one trust the Boncompagni copy « sauf à en résoudre les très fréquentes abréviations » — read.",
      "Tannery and Henry, Œuvres de Fermat t. I, p. xxix — read: Libri annotated the margins of the Descartes letters in this volume. The pencilled « Cousin VI, 387 », « Cousin VIII, 448 » etc. on views 75–108 refer to Cousin's Œuvres de Descartes (1824–1826) and may be those annotations; the hand was not compared.",
    ],
    status: 'matched',
    settle:
      "Correct the heading of the sixth copy in the reading to « du xxx Auril 163[9?] » with a footnote to Adam–Tannery II, and check on view 87 whether the last digit can be read as 9. Compare one marginal « Cousin » note with Libri's hand (Libri's notes in NAF 3280, Tannery–Henry's A₁) to settle whose they are.",
  },
  {
    id: 'naf-10556-pujos-letter-not-printed-whole',
    cote: 'naf-10556',
    pages: 'views 66–67 (ff. 29v–30r)',
    kind: 'codicological',
    claim:
      "The letter of « Pujos » to Mersenne, Lyon, 9 May 1641 — with its lemma on the ratio CA·CN : CB·CE for chords through two points inside a circle and the construction by a tangent from the point dividing AB externally — is not printed in full in the Œuvres de Fermat or in Adam–Tannery, which quote only its opening and its close; Tannery–Henry announced it for their supplementary volume, and t. IV (1912) does not contain it.",
    basis:
      "Heading « Lettre de Monsr Pujos au pere Mersenne », signature « Pujos » and date « A Lyon ce ixe May 1641 » on the leaves (views 66–67); the lemma, the problem, the construction and six figures follow, then the close on M. Blanc's book and « les papiers de Mr fermat ».",
    ours:
      "The modern statement of the lemma and the remarks that the construction gives two solutions in general and misses the ratio 1, which are the reading's. The name is read « Pujos » with a doubtful initial, as Tannery–Henry and Adam–Tannery also read it.",
    literature: [
      "Tannery and Henry, Œuvres de Fermat t. I, p. xxx — read: pieces 31 (Mersenne–Saint-Martin) and 32 (Pujos) « seront publiées dans le Volume de Complément ».",
      "Œuvres de Fermat t. IV (1912), Compléments — read in OCR: contents list and full text searched for « Pujos »; the name occurs only in the index (« Pujos, I, xxx; II, 218 »). The Mersenne–Saint-Martin exchange is printed there, from Vienna, but not the Pujos letter.",
      "Œuvres de Fermat t. II, p. 218 n. 2 — read: cites « MS. B, f° 29 v° et suiv., lettre inédite de Pujos à Mersenne du 9 mai 1641 » for the treatises then circulating (on circles made in water, on the earth's daily motion).",
      "Adam and Tannery t. III, an addition keyed to « Page 207, l. 8 » — read: quotes the opening (f° 29v) and the close (f° 30r) from the Copie Boncompagni, not the mathematics.",
      "NOT read: de Waard et al., Correspondance du P. Marin Mersenne t. X (letters of 1641), the place where the letter would be printed whole if anywhere; not on archive.org. Nothing else was found on a correspondent of Mersenne named Pujos.",
    ],
    status: 'candidate',
    settle:
      "Open de Waard's Correspondance t. X at 9 May 1641. If the letter is there in full, the entry becomes matched and the reading should cite it; if it is there only by mention, or absent, the lemma and its construction are unpublished as far as the editions go.",
  },
  {
    id: 'naf-10556-saint-martin-weekday',
    cote: 'naf-10556',
    pages: 'views 63–64 (f. 28r–v)',
    kind: 'historical',
    claim:
      "The Œuvres de Fermat print Mersenne's note to Saint-Martin as « Lundi 13 juin <1640> » from the Vienna autograph, but 13 June 1640 was a Wednesday; the copy in NAF 10556, which Tannery–Henry listed but did not use for this piece, is dated « ce lundy 15e Juing » with « du xiije Juing » in the margin, and neither date is a Monday in 1640.",
    basis:
      "The dates on the leaves: signature « Mersenne. ce lundy 15e Juing » and marginal « du xiije Juing », both in the copyist's hand, no year (view 63). The printed dateline: Œuvres de Fermat t. IV, Compléments III, pp. 69–70, « Lundi 13 juin < 1640 > » and « Ce lundy, 13 juin », « Autographe. Vienne, Hofbibl. MS. 7049 ». Weekdays in the Gregorian calendar, in force in France: 13 June is a Monday in 1639 and 1644; 15 June in 1637, 1643 and 1648.",
    ours:
      "The weekday computation, and only that; no year is proposed here. The comparison also shows that the copy agrees with the printed autograph on Saint-Martin's figures — 35 aliquot parts, sum 3255, 3360, 1296, the 360th power and two 18th powers — except that the answer's number reads « 40000 » (doubtful) where the print has 49000. That the figures are wrong (49000 has 47 aliquot parts; 1296 has 25 divisors) is the reading's arithmetic, not a claim about the literature.",
    literature: [
      "Tannery and Henry, Œuvres de Fermat t. IV (1912), « Extraits de la correspondance de Mersenne et de Saint-Martin », pp. 69–71 — read (archive.org OCR). The note says Despeyrous's copy (NAF 3282, f. 116v) took the hand for Fermat's; NAF 10556 is not cited for this piece.",
      "Tannery and Henry t. I, p. xxx, piece 31 — read: the copy is listed (« Copie d'une lettre du père Mersenne et de la responce de Mr de St Martin conser du Grand Conseil »).",
      "Tannery and Henry t. II, p. 260 and its notes on Pierre Bruslart de Saint-Martin — seen in OCR; nothing on this date.",
      "NOT read: de Waard's Correspondance du P. Marin Mersenne for 1639–1644, which may date the note otherwise; the Vienna autograph.",
    ],
    status: 'candidate',
    settle:
      "Look up the note in de Waard's Correspondance (index under Saint-Martin) and see which year it is given and why. If de Waard already dates it to a year in which the weekday fits, or discusses the conflict, the entry becomes matched. If not, the autograph's « 13 » and the copy's « 15 » should be read on the originals before anything is said about the year.",
  },
  {
    id: 'naf-10556-galileo-second-edition',
    cote: 'naf-10556',
    pages: 'views 119–246 (ff. 56r–114v)',
    kind: 'codicological',
    claim:
      "The French « Discours au serenissime Dom Cosme 2 » of NAF 10556 is a translation of the second edition of Galileo's Discorso intorno alle cose che stanno in su l'acqua (Florence, Giunti, 1612) or of a later reprint of it, not of the first: it contains the passage on sunspots as material contiguous to the solar surface which the second edition added in distinct type. No edition or catalogue searched describes this translation beyond its title.",
    basis:
      "Views 120–121 (ff. 56v–57r): after the hypotheses on the spots (rotation of the sun, or invisible bodies circling it), the copy goes on « … matieres contigues a la superficie du Corps solaire et que continuellemt. il s'en produict … portees en ronde par la … conuersion du soleil en soy », which renders « Ànnomi finalmente le continuate osservazioni accertato, tali macchie esser materie contigue alla superficie del corpo solare … » of the Edizione nazionale, t. IV, p. 64. Cosimo Giunti's preface to the second edition, printed in the same volume, says the additions were set « di diverso carattere ».",
    ours:
      "The comparison with the Edizione nazionale, made on its OCR, where the typeface that marks the additions cannot be seen: that this passage is one of the additions is inferred from the OCR's italic-type misreadings on these lines and from the sense (it settles what the preceding sentence leaves as hypotheses). Only this one addition was checked. The translator, the date of the translation and the hands are not identified.",
    literature: [
      "Galileo, Opere, Edizione nazionale t. IV (Favaro, 1894), Avvertimento pp. 5–9 and the Discorso pp. 63 ff. — read in OCR: the text is reproduced from the second edition with additions distinguished by type; the Avvertimento names no French or Latin translation and no manuscript copy of the Discorso; « francese » and « traduzione » do not occur in it.",
      "Carli and Favaro, Bibliografia Galileiana 1568–1895 (1896) — searched in OCR: the entries for the Discorso (nos. 47–48 and later editions) record no translation into French or Latin; entry 2009 bis points to Narducci's catalogue of Boncompagni's manuscripts (1892) for Galileo items including n° 587, which the BnF notice identifies with this volume.",
      "Tannery and Henry, Œuvres de Fermat t. I, p. xxviii — read: gives the spine title « … et Traduction d'un Discours de Galilée » and describes only the Fermat part. Adam–Tannery II, pp. xi–xiv — read: describes only the Descartes letters.",
      "BnF notice cc5001v — read: gives the French title of the Discours, nothing on its source or translator.",
      "NOT read: Narducci 1892, n° 587; Drake's translation and commentary of the Discorso (1960, 1981); any study of the French reception of the Discorso. Web search was unavailable.",
    ],
    status: 'candidate',
    settle:
      "Check on page images of the 1612 second edition (or the Edizione nazionale) that the sunspot sentence is set in the distinct type, and check two more additions against the copy. Then read Narducci 1892, n° 587, and the Galileo literature on French translations: if a study of this manuscript translation exists, the entry becomes matched.",
  },
  {
    id: 'naf-10556-galileo-latin-phrases',
    cote: 'naf-10556',
    pages: 'views 120, 164, 191, 198',
    kind: 'codicological',
    claim:
      "The French translation of the Discorso in NAF 10556 leaves several phrases in Latin where Galileo's printed text has Italian prose — « Etiam paucissimorum secundorum », « vsque ad occultatum seu absconsum Iouem », « quæ quidem si attentius consideremus … quod spectat ad resistantiam Crassiej », « mediante figura impotente seu insuffisiente (ob suam latitudinem) ad penetrandam aquæ Crassitiam » — a feature no source searched mentions.",
    basis:
      "The Latin phrases as the transcriptions read them, views 120, 164 and 191 (the seam of the misbound quires), 198; the Italian at the same places in the Edizione nazionale t. IV: « anche di pochissimi secondi », « sino all'occultazion di Giove » (p. 64), « … attentamente considereremo, troverremo come tutti i corpi solidi … », « mediante la figura impotente, per la sua larghezza, a fender la crassizie dell'acqua ».",
    ours:
      "The comparison with the OCR of the Edizione nazionale. Why the translator kept Latin is not known: a Latin intermediary, a translator thinking in school Latin, or a draft left unfinished are all possible, and none is asserted. The transcriptions spell « Crassiej » for crassitiei as written.",
    literature: [
      "Galileo, Opere t. IV (1894) — read in OCR at the places cited; the Italian there is Italian. The Avvertimento says Latin was the dress in which the Accademico Incognito's Considerazioni first circulated, not the Discorso.",
      "Carli and Favaro, Bibliografia Galileiana (1896) — searched in OCR: no Latin translation of the Discorso listed among the entries that carry its title.",
      "NOT read: Narducci 1892, n° 587; Drake 1981; studies of Galileo in French in the seventeenth century.",
    ],
    status: 'candidate',
    settle:
      "List every Latin phrase of views 119–246 against the Italian, and look for a Latin version of the Discorso (manuscript or printed) whose wording matches them. If one exists, the translation was made from it, or with it, and the entry changes to that claim.",
  },
  {
    id: 'naf-10556-galileo-misbound-quires',
    cote: 'naf-10556',
    pages: 'views 164–216 (ff. 75v–100r)',
    kind: 'codicological',
    claim:
      "In NAF 10556 the two twelve-leaf runs ff. 76–87 and ff. 88–99 of the Galileo translation are bound in reverse order, so that the text reads ff. 56–75, 88–99, 76–87, 100–114 (views 119–164, 191–215, 165–190, 216–246); nothing is missing. No description searched records it.",
    basis:
      "Sense and the copyist's marginal paragraph numbers agree at the three seams: view 164 ends « …consideremus periò » (30) and view 191 begins « quod spectat ad resistantiam Crassiej » (31); view 215 ends « …mais, mesmes sans » (44) and view 165 begins « le pouuoir d'estre plus diuisées » (45); view 190 ends « …formé vn vaisseau » (59) and view 216 begins « auec le fondz de plomb » (60). The library's ink foliation runs straight through the misbound order, so the error predates it.",
    ours:
      "The identification of the misbinding, from the transcriptions; the order of the Edizione nazionale (« considereremo, troverremo come tutti i corpi solidi » following on « le quali, se più attentamente ») agrees with it at the first seam. That the two runs are quires is inferred from their size; the sewing was not seen.",
    literature: [
      "BnF notice cc5001v — read: no mention of the order of the leaves.",
      "Tannery and Henry, Œuvres de Fermat t. I, pp. xxvii–xxx; Adam–Tannery II, pp. xi–xiv — read: they describe only the Fermat and Descartes parts.",
      "NOT read: Narducci 1892, n° 587.",
    ],
    status: 'candidate',
    settle:
      "Read Narducci's description of n° 587. If it notes the inversion, the entry becomes matched; otherwise a person collating views 164/191, 215/165 and 190/216 on the images confirms it and the BnF can be told.",
  },
  {
    id: 'naf-10556-spine-and-end-leaves',
    cote: 'naf-10556',
    pages: 'views 247–256 (ff. 115r–116r, binding)',
    kind: 'codicological',
    claim:
      "Tannery–Henry (1891) give the spine title the transcriptions could not read — « Copie de lettres de Fermat de Descartes et Traduction d'un Discours de Galilée », not « Opera Varia? … » — and count 118 numbered leaves, where the volume now ends at f. 116 and the BnF records that « le fragment de Torricelli ne se trouve plus à la fin ».",
    basis:
      "Batch 13: the spine was read only at thumbnail size (« Opera Varia? … Fermat, Descartes et traduction d'un discours de Galilée ») and flagged as unsure; f. 115r carries an ink « 115 » struck through with a blue « 115 », and f. 116r an ink « 116 » struck through with a pencil figure read « 116 » or « 118 ». Tannery–Henry t. I, p. xxviii: the spine inscription, the covering « en peau de porc », the figures 1 and 4 on the board and the effaced « Au Citoyen Mauduyt » they revived with tannin; p. xxix: « 118 feuillets numérotés (au crayon) ».",
    ours:
      "The bringing together of the three. That the two leaves missing from Tannery–Henry's count are the Torricelli fragment is a possibility, not a finding: the struck-through numbers on ff. 115–116 show a renumbering whose date is unknown.",
    literature: [
      "Tannery and Henry, Œuvres de Fermat t. I, pp. xxviii–xxix — read (archive.org OCR).",
      "Adam–Tannery II, Avertissement § II — read: Tannery's identification of « Mauduyt » with the Mauduit whose papers were inventoried after his execution (April 1794), which explains how the volume reached Vicq d'Azyr.",
      "BnF notice cc5001v — read: « 115 f. », « reliure parchemin », « Le fragment de Torricelli ne se trouve plus à la fin ».",
      "NOT read: Narducci 1892, n° 587, which should say what the Torricelli fragment was and how many leaves it had.",
    ],
    status: 'matched',
    settle:
      "The spine title is matched: correct the reading's footnote and batch 13's header to Tannery–Henry's reading. For the end of the volume, Narducci 1892 n° 587 and the BnF acquisition record should say when the Torricelli leaves left it and where they are now.",
  },
];
