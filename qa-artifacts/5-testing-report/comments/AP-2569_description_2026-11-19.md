On the Dev Dealer portal, the download icon next to "Contract #N" on a quote's Roadside Protection row ({{/quote/\{id\}/road-side-protection-contract-download}}) returns HTTP 500 and the French "Erreur" page instead of the roadside contract PDF.

*Environment:* Dev (v2dev) · Always (8 of 8 requests, 5 quotes) · Found by AP2496_005 step 3 (AP-2496)

*Steps*
# Sign in to the Dealer portal (https://v2dev.garantieavantageplus.ca/login) as the QA dealer (dealer 1380, "Test QA staging").
# Open https://v2dev.garantieavantageplus.ca/quote/6909/details — the Roadside Protection row shows "Contract #2805 CA$250.00" and a download icon.
# Click the download icon on the Roadside Protection row (opens {{/quote/6909/road-side-protection-contract-download}}).
# Check the response in the browser's Network tab.

*Expected:* the roadside contract PDF (HTTP 200, application/pdf), like the warranty row's PDF icon on the same quote ({{/warranty/854/pdf}}, 200).
*Actual:* HTTP 500, text/html, page "Erreur — Désolé, l'application éprouve des difficultés techniques."; no file.

*Note:* also in AP2496_004 step 3 (same quote), on quote 6913 (contract #2806, AP2496_007 step 4) and on quotes 6899 (#2803), 6856 (#2793), 6597 (#2782). Workaround: "Contract #N" → {{/quote/\{id\}/auto-shield-contract/\{n\}}} → "en" link opens the PDF (200).

The roadside download icon of quote 6909 returns the French "Erreur" page (HTTP 500):

!AP2496_005-step3-RoadsideIndividualDownload500-Q6909_Nov19_fail.png|thumbnail!

Request lines (method, URL, status only): [^AP2496_004-step3-4-NetworkRequests-6909_Nov19_fail.txt] (quotes 6909, 6899, 6856, 6597) · [^AP2496_007-rerun-Fingerprint-NetworkRequests-6913_Nov19R2_fail.txt] (quote 6913)
