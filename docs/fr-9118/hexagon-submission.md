# Hexagon submission — Fr 9118, f. 86 (v1)

Files: `~/Downloads/germain-fr9118-v1.zip` (article.tex, article.pdf, fr-9118-f86.png). Compiles alone with tectonic (TikZ figures are inline).

## Title (French, as in the article)

« Il y aurait plusieurs choses à rectifier » : une objection de Sophie Germain à la composition des formes de Gauss (BnF, Français 9118, f. 86)

## Title (English)

"There would be several things to correct": Sophie Germain's objection to Gauss's composition of forms (BnF, Français 9118, f. 86)

## Author

Michel Hua, independent researcher. ORCID 0009-0002-8304-0683.

## Language

French.

## Abstract (English)

An undated leaf among Sophie Germain's papers (BnF, Français 9118, f. 86) objects to an example in the Disquisitiones arithmeticae. Gauss gives (8, −1, 37) as the composite of the binary quadratic forms (16, 3, 19) and (8, 1, 37) (art. 243, p. 372 of the 1801 Latin edition, the page the leaf cites). Germain answers that "this product is also (13, −2, 23)", that the product of two forms always yields two, and that there would therefore be "several things to correct" in Gauss's theory. The computation bears Gauss out. Germain's second form is the composite of the opposite form (16, −3, 19) with (8, 1, 37), that is, a form composed "indirectly" in the sense of art. 235; in the cyclic class group of order 8 of determinant −295, the two results are distinct classes. Read as a statement about classes taken up to their opposites, Germain's general sentence is correct; her conclusion is not, since Gauss had fixed the direction of composition himself (art. 239). The note transcribes the leaf, redoes the computation with Dirichlet's united forms, restates Gauss's uniqueness theorem in modern terms and shows that Germain's form is a counterexample once its sign hypothesis is dropped, and relates her two-valued product to the quotient of the class group by inversion and to Buchstaber's two-valued groups. No study consulted mentions the leaf. The computations are checked in Lean 4 with mathlib.

## Keywords

Sophie Germain; Gauss; Disquisitiones arithmeticae; binary quadratic forms; composition of forms; class group; two-valued groups; history of number theory; manuscripts; Lean.

## MSC 2020

Primary 01A55. Secondary 11E16, 11R29, 11-03.

## Licence

As for the NAF 4073 note. The facsimile (Figure 1) is a Gallica reproduction (gallica.bnf.fr / BnF), excluded from the article's licence, as its caption says.

## Comment field

10 pages, 3 figures. In French. Lean proofs: https://github.com/Commutator-IO/GermainArchivesProofs (Germain/NumberTheory/Fr9118Composition.lean).

## Before depositing

1. **Mail to A. Fiocca.** The draft says you are taking more time to analyse this article "avant de le diffuser". Send that mail, and ideally wait for her answer on whether she knows the leaf, before depositing, or reword the mail.
2. **GermainArchivesProofs.** The Lean file is not committed or pushed. The article cites it by path, so push it first (README and formalization.yaml do not mention it yet).
3. **Checked by Michel on 7 Dec 2026:** the whole text of the leaf and every Gauss quotation. Cox DOI checked on Crossref (1st edition, ISBN 9780471506546). Buchstaber's coset construction checked through Buchstaber–Gaifullin–Veselov 2022 (Construction 1.3, citing Buchstaber 2006 §6), now cited too. **Still unchecked:** Cox §7 for the form/ideal-class correspondence; the body of Buchstaber 2006; the Cox DOI (it may point to the reissue, not the 1989 printing).
4. **ORCID** is not in the article header (the E683 note has it in a footnote). Add it if you want consistency.
