// Seed data derived from ASI - ALAW Process Manual 2026 Table of Contents
// and matched Important Notes. Official content is summarized/structured
// from available PDF pages. Full step text would be expanded from complete PDF extraction.

export const seedProcedures = [
  {
    id: 'credentials',
    title: 'Credentials',
    description: 'Login credentials and access information for various systems used in ALAW processes.',
    category: 'General',
    tags: ['credentials', 'login', 'access', 'gsccca', 'texastitle'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [4, 7],
    content: `## Purpose
Maintain and use the correct credentials for court and title search websites.

## GSCCCA.org (Georgia)
- User name: George6694*
- Password: 100galleria
- Alternative: George6695* / 100galleria
- Important: only 1 person can be logged in to the account at a time; subsequent logins will log the previous user out.

## Texas Title (texastitle.com)
- Username: rrodriguez3@alaw.net
- Password: PaS$word1

Always enter the appropriate captcha.`,
    steps: [
      'Locate the required system credentials from this procedure or secure internal list.',
      'Log in using the provided username and password.',
      'Complete any CAPTCHA or security checks.',
      'Remember single concurrent login limitations where noted.'
    ]
  },
  {
    id: 'ga-federal-tax-lien',
    title: 'GA Federal Tax Lien',
    description: 'Procedure for searching and handling Federal Tax Liens and GA Department of Revenue Liens in Georgia files.',
    category: 'Title / Liens',
    tags: ['ga', 'federal tax lien', 'irs', 'gsccca', 'title review'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [5, 6, 7, 8, 9, 10, 11, 12, 13],
    content: `## Purpose
Identify and document any IRS/Federal Tax Liens or GA Department of Revenue Liens that may affect the property or borrowers.

## Initial Review
1. Open file in Perfect Practice and go to FC_INFO / Title Review to determine the note/mortgage signers.
2. Go to View Files / SCRA / SSN Verification. Make note of the last four digits of each person’s SS#.
3. Go to View Files / Exam Docs and review all of the title reports AND all title updates received to locate any IRS/Federal Tax Liens or GA Department of Revenue Liens.

## Matching Rules
- If a lien lists an SS#, compare the last four digits to our borrowers.
- If they do not match, that lien does not belong to our borrower.
- If the SS# matches or you cannot rule out our borrower, save a copy of the lien.
- Federal Tax Liens are valid for 10 years. Liens older than 10 years do not need to be saved.

## Saving Liens
Create a new folder named **IRS Review**. Save all relevant copies to that folder.

## Flagging the File
If we cannot 100% rule out a lien is for our borrower, flag the file as “Yes” in the GA_WORKFLOW questionnaire for the field “Does Federal Tax Lien Exist”.

### Examples that cannot be ruled out:
1. Borrower name is John Smith Jr. but Lien is against John Smith
2. Last 4 of the SSN matches any defendant regardless of the name
3. Borrower name is John E. Smith but lien is against John Smith
4. If the field is already marked as “YES” do not change it to a “NO” without management or attorney approval in writing.
5. If any notes in PP indicate there is a FTL we must select “Yes” and send notice to IRS.

## GSCCCA.org Search
After reviewing title documents, search gsccca.org to verify the title search did not miss any liens.
1. Go to gsccca.org and log in.
2. Click Search → Lien Index → Name Search.
3. Search by each name provided on the spreadsheet.
4. Review each result. Click DP or RP for documents.
5. If Reverse Party (Claimant) is UNITED STATES INTERNAL REVENUE SERVICE (or derivation), View Image and save to IRS Review folder as File# - FTL (or FTL1, FTL2 etc.).
6. After all reviews, update GA_Workflow → Does Federal Tax Lien Exist = Yes or No.`,
    steps: [
      'Open file in Perfect Practice → FC_INFO / Title Review → note signers.',
      'View Files / SCRA / SSN Verification → note last 4 of each SSN.',
      'Review all title reports and updates in Exam Docs for IRS/GA DOR liens.',
      'Compare SS# last 4 digits; save matching or unruled-out liens to IRS Review folder.',
      'Ignore liens older than 10 years.',
      'Search gsccca.org Lien Index by Name for each borrower.',
      'Save any IRS liens found as PDF to IRS Review folder.',
      'Update GA_WORKFLOW “Does Federal Tax Lien Exist” field.',
      'Move to next file.'
    ]
  },
  {
    id: 'tx-federal-tax-lien',
    title: 'TX Federal Tax Lien Search Procedure',
    description: 'Procedure for searching Federal Tax Liens on Texas files using Texas Title and county records.',
    category: 'Title / Liens',
    tags: ['tx', 'texas', 'federal tax lien', 'irs', 'texastitle'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [14, 15, 16, 17],
    content: `## Purpose
Identify and document any IRS/Federal Tax Liens affecting Texas properties or borrowers.

## Initial Steps
1. Open file in Perfect Practice → FC_INFO / Title Review to determine note/mortgage signers.
2. View Files / SCRA / SSN Verification → note last four digits of each SSN.
3. Review all title reports and updates in Exam Docs for IRS/Federal Tax Liens.
4. Compare SS# last 4; save matching or unruled-out liens to a new **IRS Review** folder.
5. Federal Tax Liens valid for 10 years — do not save older liens.

## Flagging
If cannot 100% rule out, flag “Yes” in NONJUD_WORKFLOW → “Does Federal Tax Lien Exist”.

Same cannot-rule-out examples as Georgia procedure apply. Do not change existing “YES” to “NO” without written management/attorney approval. If PP notes indicate FTL, select Yes and send notice to IRS.

## Texas Title Search
1. Go to texastitle.com and log in with provided credentials.
2. Go to Search County Records.
3. Locate the Property County from FC_INFO Title Review.
4. Search Full Name 1 for each borrower.
5. Review results for “TAX LIEN FEDERAL” or “Internal Revenue Service”.
6. Open document (glasses icon) and save to IRS Review folder.
7. Update NONJUD_Workflow → Does Federal Tax Lien Exist.`,
    steps: [
      'Determine note/mortgage signers from FC_INFO / Title Review.',
      'Note last 4 of each SSN from SCRA/SSN Verification.',
      'Review Exam Docs title reports for IRS liens; save relevant ones to IRS Review.',
      'Log into texastitle.com.',
      'Search County Records for the property county.',
      'Search each borrower name.',
      'Save any Federal Tax Lien documents found.',
      'Update NONJUD_WORKFLOW flag.',
      'Proceed to next file.'
    ]
  },
  {
    id: 'billing',
    title: 'Billing',
    description: 'Process for posting recoverable costs, attaching documents, and handling special client rules for billing.',
    category: 'Billing',
    tags: ['billing', 'recoverable', 'posting', 'cost', 'timecost'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [87],
    content: `## Purpose
Accurately post recoverable costs and fees according to client and firm rules.

## Core Requirements
- Mark costs as RECOVERABLE when appropriate.
- Attach supporting documents BEFORE posting.
- Move attached documents to the Billing folder before posting.
- Post after 1:00 PM.
- Match entries to the spreadsheet.
- Mail items require a detailed breakdown.
- Recording time costs = State Recording Fee or County fee schedule.
- Create an Impediment if a required document is missing (use the correct Cost Code).

## Special Client Rule
Carrington / Wells Fargo / Cenlar:
- NO Production in Mail Stat.

## Do Not
- Post items under $10 (unless specifically allowed).
- Attach documents AFTER posting.
- Post Non-Recoverable items without notation; skip and notate the spreadsheet.`,
    steps: [
      'Review the billing items and supporting documentation.',
      'Confirm the item is Recoverable.',
      'Attach all required documents BEFORE posting.',
      'Move attached documents into the Billing folder.',
      'Verify amount matches spreadsheet and fee schedule.',
      'Post only after 1:00 PM.',
      'For mail, include detailed breakdown.',
      'If document missing, create Impediment with correct Cost Code.',
      'For Carrington/Wells Fargo/Cenlar: do not use Production in Mail Stat.'
    ]
  },
  {
    id: 'hud-occ-letter-prep',
    title: 'HUD OCC Letter Prep',
    description: 'Strict procedure for preparing and sending HUD Occupancy Letters.',
    category: 'Letters',
    tags: ['hud', 'occ', 'occupancy', 'letter', 'fha'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [348],
    content: `## Purpose
Prepare and mail HUD Occupancy Letters according to strict HUD and client requirements.

## Strict Rules
- Send ONLY to the PROPERTY ADDRESS.
- Use the correct HUD TEMPLATE.
- If the borrower is deceased → address to “Current Occupant”.
- Date = NEXT BUSINESS DAY.
- Verify Note Signers.
- Verify FHA Case #.
- “Insurer Loan #” = FHA Case Number.
- Confirm “ALL REQUIRED FDL SENT”.

## Do Not
- Mail to Mailing Address (use Property Address only).
- Address to Estate.
- Address to the Deceased Person.`,
    steps: [
      'Confirm the correct HUD template is selected.',
      'Verify the letter is addressed ONLY to the Property Address.',
      'If deceased, change addressee to “Current Occupant”.',
      'Set the letter date to the next business day.',
      'Verify Note Signers and FHA Case #.',
      'Confirm Insurer Loan # equals the FHA number.',
      'Confirm all required FDLs have been sent.',
      'Complete QC and prepare for mailing.'
    ]
  },
  {
    id: 'ga-dup-prep',
    title: 'GA DUP Prep',
    description: 'Preparation of Deed Under Power packages for Georgia non-judicial foreclosure.',
    category: 'Georgia',
    tags: ['ga', 'dup', 'deed under power', 'non-judicial', 'qc'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [322],
    content: `## Purpose
Prepare accurate Deed Under Power (DUP) packages for Georgia non-judicial sales.

## Steps
1. Open file in Perfect Practice > DocuTrak Tab.
2. Select NON_JUDICIAL_GA document category.
3. Use the correct DUP package based on the client.
4. Enter initials on both merge prompts.
5. Save document in the DUP Folder as DUP_Draft.
6. Perform QC Review:
   - Correct Grantee
   - Correct AITNO
   - Correct AOM Date / Book / Page
   - Correct Sale Time & Newspaper
   - Correct Sale Amount
   - Correct Parcel ID (manually add if it does not merge)
   - Enter Deed Under Power Prepared Date
7. Add required supporting documents:
   - Last Recorded AOM
   - Acceleration Letter
   - Camera Ready NOS
   - Endorsed Note
8. Mark file complete on the worklist.

## Client-Specific Rules
- **Wells Fargo / SPS / SLS**: Use the client-specific DUP template.
- **Selene**: Remove all references to “Agent”.
- **Celink**: Signature block must read: “CIT Bank, N.A. by Compu-Link Corporation d/b/a Celink as its attorney in fact”.
- **Bank of America**: Remove BOA assignment language if original lender remains BOA.
- **Fay Servicing**: Signature & Notary Block must include: “Fay Servicing, LLC as attorney in fact for (entity)”.
- **CIT**: Include Title Report.
- **Fay**: Include Mortgage/Deed of Trust, Endorsed Note, Full Chain of Assignments, Allonges, Payoff/Reinstatement Figures, Financial Breakdown Form.
- **Seterus / Bank of America / LoanCare**: Include Publication Affidavit.

## Do Not
- Save outside the DUP Folder.
- Skip QC Review.
- Leave Parcel ID blank.
- Use the wrong deed package/template.`,
    steps: [
      'Open file → DocuTrak → NON_JUDICIAL_GA category.',
      'Select correct client-specific DUP package.',
      'Complete merge prompts with initials.',
      'Save as DUP_Draft in DUP Folder.',
      'QC: Grantee, AITNO, AOM Date/Book/Page, Sale Time/Newspaper, Sale Amount, Parcel ID.',
      'Manually add Parcel ID if missing.',
      'Enter Deed Under Power Prepared Date.',
      'Attach required supporting documents (AOM, Accel Letter, Camera Ready NOS, Endorsed Note).',
      'Apply client-specific signature/notary/language rules.',
      'Mark complete on worklist.'
    ]
  },
  {
    id: 'ado-docket-review',
    title: 'ADO Docket Review',
    description: 'Review of dockets related to Affidavit of Amounts Due and Owing.',
    category: 'ADO / MSJ',
    tags: ['ado', 'docket', 'review'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [5],
    content: `Review dockets for Affidavit of Amounts Due and Owing matters. Follow the detailed steps in the official Process Manual for identifying relevant entries, verifying service, and preparing related documents.`,
    steps: [
      'Locate the case in Perfect Practice.',
      'Pull or open the current docket.',
      'Review for entries related to ADO / amounts due.',
      'Note any deficiencies or required follow-up.',
      'Update file status as required.'
    ]
  },
  {
    id: 'ado-prep',
    title: 'Affidavit of Amounts and Due and Owing (ADO) Prep Step by Step',
    description: 'Step-by-step preparation of the Affidavit of Amounts Due and Owing.',
    category: 'ADO / MSJ',
    tags: ['ado', 'affidavit', 'amounts due', 'prep'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [8],
    content: `Detailed step-by-step instructions for preparing the Affidavit of Amounts Due and Owing are contained in the official Process Manual beginning on the referenced page. Follow all verification, calculation, and exhibit attachment requirements exactly.`,
    steps: [
      'Gather current payoff, payment history, and fee documentation.',
      'Verify all figures against source documents.',
      'Prepare the ADO form with accurate amounts.',
      'Attach required exhibits.',
      'Complete QC review before finalization.'
    ]
  },
  {
    id: 'ado-msj-combo',
    title: 'ADO Prep & MSJ Prep (Combination)',
    description: 'Combined preparation process for Affidavit of Amounts Due and Owing and Motion for Summary Judgment.',
    category: 'ADO / MSJ',
    tags: ['ado', 'msj', 'summary judgment', 'combo'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [26],
    content: `Combined workflow for preparing both the ADO and the Motion for Summary Judgment package. Refer to the official manual for the integrated checklist and sequencing of tasks.`,
    steps: [
      'Complete ADO preparation first.',
      'Prepare MSJ pleadings and exhibits.',
      'Ensure consistency of figures and parties between ADO and MSJ.',
      'Perform combined QC.',
      'Package for filing/service.'
    ]
  },
  {
    id: 'al-deed-under-power',
    title: 'AL Deed Under Power',
    description: 'Preparation of Deed Under Power for Alabama foreclosure sales.',
    category: 'Alabama',
    tags: ['alabama', 'deed under power', 'dup', 'foreclosure'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [54],
    content: `Follow the official Alabama Deed Under Power preparation steps, including verification of sale information, grantee details, and required exhibits as detailed in the Process Manual.`,
    steps: [
      'Confirm sale date, time, and location.',
      'Verify grantee and chain of title.',
      'Prepare Deed Under Power document.',
      'Attach required supporting documents.',
      'QC and finalize.'
    ]
  },
  {
    id: 'alabama-nos-access',
    title: 'Alabama NOS and Access Job Aide',
    description: 'Job aid for Alabama Notice of Sale and access-related tasks.',
    category: 'Alabama',
    tags: ['alabama', 'nos', 'notice of sale', 'access'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [69],
    content: `Job aid covering Alabama Notice of Sale preparation and related access procedures. Consult the full manual section for templates, timing, and publication requirements.`,
    steps: [
      'Confirm publication requirements for the county.',
      'Prepare Notice of Sale.',
      'Handle any access or occupancy related notices.',
      'Update Perfect Practice and worklist.'
    ]
  },
  {
    id: 'bk-noa',
    title: 'BK NOA',
    description: 'Bankruptcy Notice of Appearance procedures.',
    category: 'Bankruptcy',
    tags: ['bankruptcy', 'noa', 'notice of appearance'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [168],
    content: `Procedures for filing or handling Notices of Appearance in bankruptcy matters related to foreclosure files.`,
    steps: [
      'Identify bankruptcy case and court.',
      'Prepare Notice of Appearance.',
      'File according to local rules.',
      'Update Perfect Practice with filing details.'
    ]
  },
  {
    id: 'boarding-collections',
    title: 'Boarding Collections',
    description: 'Process for boarding new collection / foreclosure files into the system.',
    category: 'Boarding',
    tags: ['boarding', 'collections', 'new file', 'setup'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [181],
    content: `## Important
For ALL tasks that have Boarding:
MAKE SURE TO ADD THE ADDRESS IN MAIN ADDRESS/PHONE
Location/Type: Property Address

Follow the full boarding checklist in the Process Manual for data entry, document upload, and initial review steps.`,
    steps: [
      'Create or open the new matter in Perfect Practice.',
      'Enter all borrower, property, and loan data accurately.',
      'Add the Property Address under Main Address/Phone with Location/Type = Property Address.',
      'Upload initial referral documents.',
      'Complete initial questionnaires and flags.',
      'Route to appropriate team/worklist.'
    ]
  },
  {
    id: 'complaint-prep',
    title: 'Complaint Prep',
    description: 'Preparation of foreclosure complaints.',
    category: 'Litigation',
    tags: ['complaint', 'foreclosure', 'litigation', 'prep'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [204],
    content: `Standard process for drafting and preparing foreclosure complaints. Verify all parties, amounts, and exhibits against the referral and title documents.`,
    steps: [
      'Review referral and title documents.',
      'Confirm all necessary parties and capacities.',
      'Draft complaint using correct template.',
      'Attach required exhibits.',
      'QC and prepare for e-filing or service.'
    ]
  },
  {
    id: 'complaint-prep-oh',
    title: 'Complaint Prep OH',
    description: 'Ohio-specific complaint preparation procedures.',
    category: 'Litigation',
    tags: ['ohio', 'complaint', 'prep'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [224],
    content: `Ohio-specific requirements and templates for foreclosure complaint preparation.`,
    steps: [
      'Use Ohio-specific complaint template.',
      'Verify local rule compliance.',
      'Complete Ohio-required allegations and exhibits.',
      'QC and finalize.'
    ]
  },
  {
    id: 'default-docket-review',
    title: 'Default Docket Review',
    description: 'Review of court dockets for default-related entries.',
    category: 'Default',
    tags: ['default', 'docket', 'review'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [240],
    content: `Process for reviewing dockets to determine readiness for default judgment or related motions.`,
    steps: [
      'Pull current docket.',
      'Identify service and default-related entries.',
      'Note any deficiencies.',
      'Update file status / worklist.'
    ]
  },
  {
    id: 'default-review-prep',
    title: 'Default Review – Prep',
    description: 'Preparation steps following default docket review.',
    category: 'Default',
    tags: ['default', 'prep', 'review'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [246],
    content: `Preparation of default packages after docket review confirms readiness.`,
    steps: [
      'Confirm all service is complete and time has run.',
      'Prepare default motion / affidavit package.',
      'Attach required proofs.',
      'QC and submit.'
    ]
  },
  {
    id: 'drafting-nc-eviction-complaint',
    title: 'Drafting NC Eviction Complaint',
    description: 'Drafting eviction complaints for North Carolina matters.',
    category: 'Eviction',
    tags: ['nc', 'north carolina', 'eviction', 'complaint'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [256],
    content: `North Carolina specific process and forms for drafting eviction / summary ejectment complaints.`,
    steps: [
      'Confirm jurisdiction and grounds.',
      'Use correct NC template.',
      'Verify parties and property description.',
      'Prepare and QC complaint package.'
    ]
  },
  {
    id: 'drafting-ppfn',
    title: 'Drafting PPFN',
    description: 'Drafting of Pre-Foreclosure Notice or related PPFN documents.',
    category: 'Notices',
    tags: ['ppfn', 'pre-foreclosure', 'notice'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [274],
    content: `Process for drafting Pre-Foreclosure Notices (PPFN) according to state and client requirements.`,
    steps: [
      'Confirm applicable state and client rules.',
      'Pull required data from Perfect Practice and documents.',
      'Draft using correct template.',
      'QC and prepare for mailing/filing.'
    ]
  },
  {
    id: 'e-filing-complaint',
    title: 'E - Filing Complaint',
    description: 'Electronic filing procedures for complaints.',
    category: 'E-Filing',
    tags: ['e-filing', 'complaint', 'filing'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [289],
    content: `## Core Steps
- Verify State / County.
- Add Perfect Practice notes.
- Add Time Cost.
- Check if already done.
- Track in Fee Tracker where applicable.

## Special Notes
- Levy County → Lis Pendens Fee.
- Closed FL Case → $50 Reopen Fee.`,
    steps: [
      'Verify correct state and county portal.',
      'Confirm case is not already filed.',
      'Prepare and upload documents according to portal requirements.',
      'Add PP notes and time cost.',
      'Track fees in Fee Tracker.',
      'Handle special fees (Levy County LP, FL reopen).'
    ]
  },
  {
    id: 'e-filing-non-fee',
    title: 'E - Filing Non Fee',
    description: 'Electronic filing of non-fee documents.',
    category: 'E-Filing',
    tags: ['e-filing', 'non-fee'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [308],
    content: `Procedures for e-filing documents that do not require a filing fee.`,
    steps: [
      'Identify the correct portal and document type.',
      'Prepare documents per portal specs.',
      'File and obtain confirmation.',
      'Update Perfect Practice and save confirmation.'
    ]
  },
  {
    id: 'ga-nos-prep',
    title: 'GA NOS Prep',
    description: 'Preparation of Notice of Sale for Georgia foreclosures.',
    category: 'Georgia',
    tags: ['ga', 'nos', 'notice of sale'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [339],
    content: `Georgia Notice of Sale preparation, including publication requirements, timing, and content verification.`,
    steps: [
      'Confirm sale date, time, place, and newspaper.',
      'Prepare NOS using correct template.',
      'Verify all required language and parties.',
      'QC and prepare for publication / recording.'
    ]
  },
  {
    id: 'inbound-e-serve',
    title: 'Inbound E-Serve Processing',
    description: 'Processing of inbound electronic service documents.',
    category: 'Service',
    tags: ['e-serve', 'inbound', 'service', 'litigation'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [354],
    content: `## Key Rules
- READ carefully.
- Match case # across: Email, Document, Perfect Practice.
- Screenshot Lit Process Drop.
- Check if already dropped.
- Case Type Gen_Lit: Always copy genlit@alaw.net.

## Priority
1. 8.27 Sheet
2. Answered Queries
3. Previous Work

Prioritize with LIT PROCESS. Use correct notes/comments. Save docs properly.

## Bank of America MRT Files
- Upload all pleadings received on MRT files within 48 hours.
- If there is no MRT Questionnaire present, complete the task as usual and move on.

## Motion Calendar / Hearings
- Check for Zoom link in hearing notices.
- Review hearing details in LP / PP.
- If Zoom link exists in the notice/email and no Zoom link is entered in PP, enter/update it.
- Coordinate with Hearings & Trial Team when needed.

## Routing Notes
Joshua Pasqualone > Nathan Gryglewicz
Justin Ritchie > Philip Reznik

## Do Not
- Process if Transferred Out → STOP
- Process if Already Processed → SKIP
- Guess → ASK
- Forward the email if case number not found. Note it, tag as case number not found, move to Can’t find folder.`,
    steps: [
      'Open the inbound e-serve email/document carefully.',
      'Match case number across email, document, and Perfect Practice.',
      'Screenshot the Lit Process Drop if applicable.',
      'Check whether the item has already been processed/dropped.',
      'For Gen_Lit cases, copy genlit@alaw.net.',
      'Apply priority order (8.27 Sheet → Answered Queries → Previous Work).',
      'Save documents to the correct folders.',
      'Update notes/comments in Perfect Practice.',
      'Handle BofA MRT files within 48 hours.',
      'Update Zoom links for hearings when present.',
      'Route according to the named attorney mapping if needed.'
    ]
  },
  {
    id: 'inbound-mail-processing',
    title: 'Inbound Mail Processing',
    description: 'Processing of physical and electronic inbound mail.',
    category: 'Mail',
    tags: ['mail', 'inbound', 'processing'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [365],
    content: `Standard procedures for receiving, sorting, scanning, and routing inbound mail related to foreclosure and litigation files.`,
    steps: [
      'Receive and sort mail by type/urgency.',
      'Scan and save to appropriate file folders.',
      'Update Perfect Practice with receipt notes.',
      'Route to the correct team or worklist.'
    ]
  },
  {
    id: 'msj-docket-review',
    title: 'MSJ Docket Review',
    description: 'Docket review for Motion for Summary Judgment readiness.',
    category: 'ADO / MSJ',
    tags: ['msj', 'docket', 'review', 'summary judgment'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [385],
    content: `Review court dockets to determine whether a file is ready for Motion for Summary Judgment filing.`,
    steps: [
      'Pull current docket.',
      'Verify service and response deadlines.',
      'Identify any pending motions or stays.',
      'Update readiness status.'
    ]
  },
  {
    id: 'msj-prep',
    title: 'MSJ Prep',
    description: 'Preparation of Motion for Summary Judgment packages.',
    category: 'ADO / MSJ',
    tags: ['msj', 'summary judgment', 'prep'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [388],
    content: `Full preparation process for Motion for Summary Judgment, including affidavits, exhibits, and proposed orders.`,
    steps: [
      'Confirm docket readiness.',
      'Gather supporting affidavits and exhibits.',
      'Draft MSJ, memorandum, and proposed order.',
      'QC package for consistency with ADO figures.',
      'Prepare for filing and service.'
    ]
  },
  {
    id: 'title-review',
    title: 'Title Review',
    description: 'Comprehensive title review process for foreclosure files.',
    category: 'Title / Liens',
    tags: ['title', 'review', 'exam', 'liens'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [398],
    content: `Detailed title examination and review procedures, including identification of issues, liens, and curative requirements.`,
    steps: [
      'Obtain and review the title commitment / search.',
      'Identify exceptions, liens, and ownership issues.',
      'Compare to referral and prior title work.',
      'Flag issues requiring curative action or attorney review.',
      'Update Perfect Practice title questionnaires.'
    ]
  },
  {
    id: 'tx-sot-nos-prep',
    title: 'TX SOT and NOS Prep',
    description: 'Preparation of Substitute Trustee documents and Notice of Sale for Texas.',
    category: 'Texas',
    tags: ['tx', 'texas', 'sot', 'nos', 'substitute trustee'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [427],
    content: `Texas-specific preparation of Substitute of Trustee (SOT) and Notice of Sale documents.`,
    steps: [
      'Confirm current trustee and appointment status.',
      'Prepare SOT if required.',
      'Prepare Notice of Sale with correct sale details.',
      'QC and prepare for recording/posting.'
    ]
  },
  {
    id: 'updating-trustees',
    title: 'Updating Trustees (ASAP/Auction/XOME)',
    description: 'Process for updating trustee information in ASAP, Auction.com, and XOME systems.',
    category: 'Trustees',
    tags: ['trustee', 'asap', 'auction', 'xome', 'update'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [437],
    content: `Procedures for keeping trustee information current across the various auction and posting platforms.`,
    steps: [
      'Identify the required platform (ASAP / Auction.com / XOME).',
      'Log in with appropriate credentials.',
      'Update or confirm trustee information for the file/sale.',
      'Save confirmation and update Perfect Practice.'
    ]
  },
  {
    id: 'usps-mail-process',
    title: 'USPS Mail Process',
    description: 'Handling of USPS mailings, tracking, and related processes.',
    category: 'Mail',
    tags: ['usps', 'mail', 'tracking', 'postage'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [442],
    content: `End-to-end process for preparing, sending, and tracking mail via USPS, including certified and first-class options.`,
    steps: [
      'Prepare documents for mailing.',
      'Select correct mail class and services (Certified, RR, etc.).',
      'Generate and apply postage / labels.',
      'Drop or arrange pickup.',
      'Save tracking and receipts to the file.',
      'Update Perfect Practice notes.'
    ]
  },
  {
    id: 'recurring-docket-pull',
    title: 'Recurring Docket Pull Project',
    description: 'Recurring process for pulling updated court dockets for Florida (and related) cases.',
    category: 'Dockets',
    tags: ['docket', 'pull', 'florida', 'recurring'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [18, 19],
    content: `## Steps
1. Review the Case List — Open the list of Florida cases provided. Locate each file in Perfect Practice.
2. Check for Existing Docket — Before pulling a new docket: Review the file for any existing docket image/PDF. If a docket has already been saved within the last 3 days, do not pull a new docket. Proceed to the next file.
3. Access the Court Website — Search the case on the appropriate Florida court website using the case number from Perfect Practice.
4. Verify Case Number Formatting — If the case does not pull correctly, compare the case number format used in Perfect Practice to the format shown on prior docket images saved in the file. Use the court website format shown on the previous docket. Retry the search using the corrected format.
5. Pull the Docket — Open the docket. Generate or print the docket as a PDF.
6. Save the PDF — Naming example: 22-001234_Docket_7.29.22.pdf`,
    steps: [
      'Open the provided Florida case list and locate each file in Perfect Practice.',
      'Check for an existing docket saved within the last 3 days; skip if present.',
      'Search the appropriate Florida court website using the PP case number.',
      'If search fails, adjust case number format to match prior docket images.',
      'Generate/print the docket as PDF.',
      'Save with naming convention FileNumber_Docket_Date.pdf.'
    ]
  },
  {
    id: 'docket-pull-sc',
    title: 'Docket Pull - South Carolina',
    description: 'How to pull court dockets for South Carolina cases.',
    category: 'Dockets',
    tags: ['docket', 'south carolina', 'sc', 'sccourts'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [20, 21, 22, 23, 24],
    content: `## Website
https://www.sccourts.org/caseSearch/

1. Click the link to begin.
2. Find the County for the file and click it (map or list).
3. Click Accept on the disclaimer page.
4. Type the case number from the worklist into the appropriate field and click Search.
5. Click the case number on the results.
6. When the case comes up, click Switch View (top left).
7. This expands all docket entries.
8. Save the image as a PDF named FileNumber_DOCKET_Date (example: 22-008917_DOCKET_11.7.2).
9. For South Carolina Dockets, save in the **Court Docs** Folder in View Files (not the main View Files area).`,
    steps: [
      'Go to https://www.sccourts.org/caseSearch/.',
      'Select the correct county.',
      'Accept the disclaimer.',
      'Enter the case number and search.',
      'Click the case number in results.',
      'Click Switch View to expand the full docket.',
      'Save as PDF: FileNumber_DOCKET_Date.',
      'Save into the Court Docs folder in View Files.'
    ]
  },
  {
    id: 'docket-pull-ar',
    title: 'Pulling Dockets in AR',
    description: 'Arkansas docket search and pull process.',
    category: 'Dockets',
    tags: ['docket', 'arkansas', 'ar', 'arcourts'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [25, 26, 27],
    content: `## Website
https://arcourts.gov/courts/clerk-of-the-courts

No login required. Select Docket Search.

Enter the case number. If it doesn’t come up as written, try different formatting (without dashes, full year, etc.).

Click Accept on the disclaimer.

Once you find the case and verify it’s the correct one, click the case number link.

Print to PDF and save in the same format as previous states in this project.`,
    steps: [
      'Go to https://arcourts.gov/courts/clerk-of-the-courts → Docket Search.',
      'Enter the case number (try alternate formats if needed).',
      'Accept the disclaimer.',
      'Click the correct case number.',
      'Print/save docket as PDF with standard naming.'
    ]
  },
  {
    id: 'docket-pull-az',
    title: 'Pulling Dockets in AZ',
    description: 'Arizona court docket search process, including handling of unavailable counties.',
    category: 'Dockets',
    tags: ['docket', 'arizona', 'az', 'azcourts'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [28, 29, 30, 31, 32, 33, 34, 35],
    content: `## Website
https://www.azcourts.gov/clerkofcourt

Select Self-Service → Case Search.

Complete CAPTCHA.

Enter case number or search by name. Note that all cases should be US Bank Vs XXX format where applicable.

**Unavailable Courts** (use county-specific sites):
- Maricopa County (and listed municipal courts)
- Pima County (and listed courts)
- State level courts

For Maricopa/Pima, use the worklist venue to determine the correct county site / Record Search site.

Pay attention to case number formatting; the worklist may contain extra characters not needed in the search field.

Print to PDF and save with standard naming.`,
    steps: [
      'Go to azcourts.gov → Self-Service → Case Search.',
      'Complete CAPTCHA.',
      'Search by case number or name.',
      'If county is Maricopa or Pima (or listed unavailable), use the specific county Record Search site indicated by the worklist venue.',
      'Adjust case number format as needed (remove extra prefixes).',
      'Verify correct case, print to PDF, save with standard naming.'
    ]
  },
  {
    id: 'docket-pull-mn',
    title: 'Pulling Dockets in MN',
    description: 'Minnesota court records search process.',
    category: 'Dockets',
    tags: ['docket', 'minnesota', 'mn', 'mncourts'],
    source: 'ALAW Process Manual 2026',
    sourcePages: [36],
    content: `## Website
https://www.mncourts.gov/Access-Case-Records/MCRO.aspx

Select / Accept the Terms and Conditions.

Proceed with case search using the available fields. Save docket as PDF with standard project naming convention.`,
    steps: [
      'Go to the MN MCRO link.',
      'Accept Terms and Conditions.',
      'Search for the case.',
      'Save docket PDF with standard naming.'
    ]
  },
  {
    id: 'accurint-pacer-scra',
    title: 'Accurint / PACER & SCRA',
    description: 'Rules and procedures for running Accurint, PACER, and SCRA checks.',
    category: 'Compliance',
    tags: ['accurint', 'pacer', 'scra', 'ssn', 'skip trace'],
    source: 'Important Notes + Process Manual',
    sourcePages: [],
    content: `## INITIAL & FINAL AUDIT REMINDER
ALL TASKS = SUBJECT TO AUDIT
GOLDEN RULE: If something looks OFF / unusual → STOP & ASK FIRST

MANDATORY SCREENSHOTS:
- During INITIAL AUDIT
- Accurint Screenshot → Accurint_Firstname Lastname

## PACER & SCRA – DO’s
- Run on ALL DEFENDANTS (Relationship Tab)
- Use FULL SSN (NO DASHES)
- Save to OPEN (WHITE) FILE ONLY
- Review BOTTOM ↑ TO TOP
- Capture Accurint Screenshot

## DON’Ts
- File is ON HOLD
- PACER already done TODAY
- PACER within 3–5 DAYS
- Loan already COMPLETED TODAY

## WELLS FARGO RULE
No SSN? → Just write: “NO AVAILABLE SSN”
- NO skip trace
- NO Accurint

## SCRA DATA INPUT – DO’s
- Add SSN ONLY if missing
- BORROWER = PRIORITY
- If SAME SSN: Keep in Borrower, Remove from Defendant
- Verify SSN with REFERRAL DOCS

## DON’Ts
- NO duplicate SSNs
- NO adding SSN to Defendant if Borrower exists
- NO Accurint for SSN search`,
    steps: [
      'Determine whether PACER/SCRA/Accurint is required for the file.',
      'Skip if file is On Hold, already done today, done within 3-5 days, or completed today.',
      'Run on ALL defendants from the Relationship tab.',
      'Use full SSN with no dashes.',
      'Save results only to the open (white) file.',
      'Review results from bottom to top.',
      'Capture required Accurint screenshot named Accurint_Firstname Lastname.',
      'For Wells Fargo with no SSN: note “NO AVAILABLE SSN” — do not skip trace or run Accurint.',
      'For SCRA data entry: prioritize Borrower, avoid duplicates, verify against referral docs.'
    ]
  },
  {
    id: 'acceleration-letters',
    title: 'Acceleration Letters',
    description: 'Preparation and quality control of Acceleration Letters.',
    category: 'Letters',
    tags: ['acceleration', 'accel', 'letter', 'nos'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## DO’s
- Sale Date = MATCH ALL (if report to client)
- All Defendants/Borrowers in relationship tab must have accel letter
- Accel Sent = iMail Date
- MUST include NOS
- Correct notes
- NAME FIX examples: Estate of Carmen Autery / Carmen Autery
- If address issues, check the NOS document (unless completely different). Follow the NOS document if PP and NOS differ.
- Always check the document for additional notes such as Pending payoff, invalid Accel or Incorrect Accel → Skip the file and report to client
- For number of defendants, follow the relationship tab
- Include c/o when appropriate

## DON’Ts
- Pending Payoff = STOP
- Missing Docs = STOP
- NO DATE CHANGES
- “Notice of Acceleration of Maturity” is not acceptable`,
    steps: [
      'Confirm Sale Date matches across all required places.',
      'Ensure every defendant/borrower on the Relationship tab has an Acceleration Letter.',
      'Set Accel Sent date to the iMail date.',
      'Include the NOS with the package.',
      'Apply correct name formatting (including Estate of ...).',
      'Resolve address discrepancies by following the NOS document.',
      'If document contains Pending Payoff / Invalid Accel / Incorrect Accel language → skip and report to client.',
      'Do not change dates.',
      'Do not use “Notice of Acceleration of Maturity” language.'
    ]
  },
  {
    id: 'referral-review',
    title: 'Referral Review',
    description: 'Initial review of new referral packages.',
    category: 'Boarding',
    tags: ['referral', 'review', 'boarding', 'impediment'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## DO’s
- Check ALL names: Note, Payoff, Statement
- Check if DECEASED
- Create Impediments when required
- Naming: Payoff = GT Date; Statement = Statement Date
- Double-check teammates’ work

## Acceptance Windows
- Statement: 32 days accepted
- Payoff: 1 week accepted
- The rest follow the same rule as Drafting FDL`,
    steps: [
      'Review Note, Payoff, and Statement for consistent names.',
      'Check for deceased borrowers and apply estate rules.',
      'Create Impediments for missing or deficient items.',
      'Name documents using GT Date (Payoff) and Statement Date.',
      'Verify acceptance windows (Statement 32 days, Payoff 1 week).',
      'Double-check any prior teammate work.'
    ]
  },
  {
    id: 'fdl-drafting',
    title: 'FDL Drafting',
    description: 'Drafting of Final Demand Letters (FDL).',
    category: 'Letters',
    tags: ['fdl', 'final demand', 'letter', 'drafting'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## DO’s
- OK even if expired
- Timeline: WF = 38 DAYS; Others = 35 DAYS
- Use whatever is in the AITNO field
- Date = NEXT BUSINESS DAY
- Match name EXACTLY in the note signatory part and letter
- Double-check calculations
- Draft for both if the address from the statement doc is different from the Note
- Check the FDL Details and verify that “Note Signor 1 Sent” is completed and has a date. If completed, mark the file as “Mailed” on the returned list.
- We can still proceed even if the Statement and Payoff are expired

## DON’Ts
- AITNO blank = STOP
- Deceased (unless estate rules apply)
- Skip if there’s $0.00 amount in Payoff and report it
- Note and Mortgage that is HELOC`,
    steps: [
      'Confirm AITNO is populated (stop if blank).',
      'Apply correct timeline (38 days WF / 35 days others).',
      'Set letter date to next business day.',
      'Match borrower name exactly to the note signatory.',
      'Double-check all calculations.',
      'If statement address differs from Note, draft for both addresses.',
      'Verify Note Signor 1 Sent status; mark Mailed if completed.',
      'Proceed even if Statement/Payoff expired (unless other stops apply).',
      'Stop for deceased (unless estate), $0.00 payoff, or HELOC.'
    ]
  },
  {
    id: 'nv-demand-letter',
    title: 'NV Demand Letter',
    description: 'Preparation of Nevada Demand Letters with mandatory Accurint screenshot.',
    category: 'Letters',
    tags: ['nv', 'nevada', 'demand letter', 'accurint'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## DO’s
- Accurint Screenshot REQUIRED
- Double-check: Boarding, Amounts, Template, County, Defendants

## Send via iMail
- No “All Other Occupants”
- Follow what is on the email
- Skip “unknown” addresses`,
    steps: [
      'Run and capture required Accurint screenshot.',
      'Verify boarding data, amounts, template, county, and defendants.',
      'Prepare the Demand Letter.',
      'Send via iMail following the email instructions.',
      'Do not include “All Other Occupants”.',
      'Skip unknown addresses.'
    ]
  },
  {
    id: 'nod-via-imail',
    title: 'NOD via iMail',
    description: 'Mailing Notice of Default via iMail (Arkansas and related).',
    category: 'Mail',
    tags: ['nod', 'notice of default', 'imail', 'arkansas'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## Steps
1. Find Recorded NOD in Pleadings folder.
2. Open iMail Tracking website.
3. Add defendants from Defendant’s Ribbon (separate entries only).
4. Attach document (single-sided).
5. Mail Settings: Certified + Electronic Receipt and First Class.
6. Mail Type: Notice of Default (AR).
7. Rules: No “All Other Occupants”; Do not combine names (even same address).
8. Save iMail receipt → Billing & Pleadings folders.
9. Add note in Perfect Practice: “Mailed NOD via iMail”.
10. Set priority to Low (green).`,
    steps: [
      'Locate the Recorded NOD in the Pleadings folder.',
      'Open the iMail Tracking website.',
      'Add each defendant from the Defendant’s Ribbon as a separate entry.',
      'Attach the NOD (single-sided).',
      'Select Certified + Electronic Receipt and First Class.',
      'Set Mail Type to Notice of Default (AR).',
      'Do not use “All Other Occupants” and do not combine names.',
      'Save the receipt to Billing and Pleadings folders.',
      'Add PP note “Mailed NOD via iMail” and set priority Low.'
    ]
  },
  {
    id: 'mailing-nohs-imail',
    title: 'Mailing NOHs via iMail',
    description: 'Mailing Notices of Hearing via iMail.',
    category: 'Mail',
    tags: ['noh', 'notice of hearing', 'imail'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## Steps
1. Find Filed NOH in NOH/HOH folder.
2. Use names & addresses under “NOTICE OF HEARING ON FORECLOSURE DEED OF TRUST”.
3. Open iMail Tracking.
4. Attach document (double-sided).
5. Mail Settings: Certified + Return Receipt.
6. Mail Type: Notice of Hearing.
7. Rules: No “All Other Occupants”; Do not combine names (even same address). Each party MUST be listed separately with an address.
8. Save receipt → Billing & NOH folders.
9. Add note: “NOH iMailed and Receipt Uploaded”.`,
    steps: [
      'Locate the Filed NOH in the NOH/HOH folder.',
      'Use the exact names and addresses from the “NOTICE OF HEARING ON FORECLOSURE DEED OF TRUST” section.',
      'Open iMail Tracking and add each party separately.',
      'Attach the document double-sided.',
      'Select Certified + Return Receipt; Mail Type = Notice of Hearing.',
      'Do not combine names or use “All Other Occupants”.',
      'Save receipt to Billing and NOH folders.',
      'Add the PP note “NOH iMailed and Receipt Uploaded”.'
    ]
  },
  {
    id: 'service-transfer-client-update',
    title: 'Service Transfer Client Update',
    description: 'Updating client and related data when a file is transferred between servicers.',
    category: 'Admin',
    tags: ['service transfer', 'client update', 'servicer change'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## Steps
1. Go to Enter/Edit Matter Info → enter File #.
2. Click Change Client → update client.
3. Update Loan Number.
4. Go to Servicer/Plaintiff Change → input Referral Date.
5. Relationship tab → delete Nationstar (or prior servicer as applicable).
6. Admin tab → remove old code, add new code (e.g., M&T).
7. Delete Closed Location if present.`,
    steps: [
      'Open Enter/Edit Matter Info and enter the File #.',
      'Change Client to the new client.',
      'Update the Loan Number.',
      'Enter the Referral Date under Servicer/Plaintiff Change.',
      'On Relationship tab, remove the prior servicer (e.g., Nationstar).',
      'On Admin tab, remove old code and add the new servicer code.',
      'Delete any Closed Location entry.'
    ]
  },
  {
    id: 'drafting-isn-sot',
    title: 'Drafting ISN SOT Using Template',
    description: 'Drafting Substitute of Trustee documents using the ISN template.',
    category: 'Texas',
    tags: ['sot', 'substitute trustee', 'isn', 'template'],
    source: 'Important Notes',
    sourcePages: [],
    content: `## Process
1. Check View Files for SOT folder.
2. If SOT draft already exists → Review for accuracy, add comment “SOT previously drafted”, skip file.
3. If NO draft: locate Title / Title Package (Referral, Exam Docs, Numeric folders).
4. Fill out SOT template with: County, Deed/Mortgage date, Borrower/Grantor, Trustee, Book, Page, County.
5. Save document in SOT folder (create if missing) as [File Number] – SOT Draft.
6. Final check: Verify all information is correct.

## Mindful Work Rules
- SLOW = ACCURATE = SAFE
- Double-check EVERYTHING
- Follow process > speed
- Always document
- If unsure → ASK`,
    steps: [
      'Check for existing SOT draft in the SOT folder.',
      'If exists: review, comment “SOT previously drafted”, skip.',
      'If not: locate title documents.',
      'Complete the SOT template with all required fields.',
      'Save as [File Number] – SOT Draft in the SOT folder.',
      'Perform final accuracy check.'
    ]
  },
  {
    id: 'imail-cost-tce',
    title: 'IMAIL Cost TCE to Add',
    description: 'Adding iMail costs to the Time Cost Entry (TCE).',
    category: 'Billing',
    tags: ['imail', 'cost', 'tce', 'billing'],
    source: 'Important Notes',
    sourcePages: [],
    content: `Enter the full invoice amount.
Follow the same rules used for processing Invoice Recurring iMail.`,
    steps: [
      'Obtain the full iMail invoice amount.',
      'Enter the full amount into the TCE following recurring iMail invoice rules.',
      'Attach supporting invoice documentation as required.'
    ]
  }
];

// Helper to generate initial Important Notes matched to procedures
export const seedImportantNotes = {
  'billing': [
    { text: 'Mark as RECOVERABLE', type: 'Process Rule', official: true },
    { text: 'Attach documents BEFORE posting', type: 'Critical', official: true },
    { text: 'Move attached documents to Billing folder before posting', type: 'Process Rule', official: true },
    { text: 'Post after 1:00 PM', type: 'Reminder', official: true },
    { text: 'Recording time costs = State Recording Fee or County fee schedule', type: 'Process Rule', official: true },
    { text: 'Create Impediment if there\'s missing document. Make sure to use the Cost Code', type: 'Warning', official: true },
    { text: 'Carrington / Wells Fargo / Cenlar: NO Production in Mail Stat', type: 'Client-Specific', official: true },
    { text: 'Do not post under $10', type: 'Warning', official: true },
    { text: 'Do not attach AFTER posting', type: 'Critical', official: true },
    { text: 'Non Recoverable → skip the file and notate spreadsheet', type: 'Process Rule', official: true }
  ],
  'hud-occ-letter-prep': [
    { text: 'Send ONLY to PROPERTY ADDRESS', type: 'Critical', official: true },
    { text: 'Use correct HUD TEMPLATE', type: 'Process Rule', official: true },
    { text: 'If deceased → “Current Occupant”', type: 'Process Rule', official: true },
    { text: 'Date = NEXT BUSINESS DAY', type: 'Process Rule', official: true },
    { text: 'Verify Note Signers and FHA Case #', type: 'Reminder', official: true },
    { text: '“Insurer Loan #” = FHA', type: 'Process Rule', official: true },
    { text: 'Confirm “ALL REQUIRED FDL SENT”', type: 'Reminder', official: true },
    { text: 'Do NOT mail to Mailing Address, Estate, or Deceased Person', type: 'Critical', official: true }
  ],
  'ga-dup-prep': [
    { text: 'Verify Grantee', type: 'Process Rule', official: true },
    { text: 'Verify AITNO', type: 'Process Rule', official: true },
    { text: 'Verify AOM Date / Book / Page', type: 'Process Rule', official: true },
    { text: 'Verify Sale Time & Newspaper', type: 'Process Rule', official: true },
    { text: 'Verify Sale Amount', type: 'Process Rule', official: true },
    { text: 'Verify Parcel ID — manually add if it does not merge', type: 'Critical', official: true },
    { text: 'Enter Deed Under Power Prepared Date', type: 'Process Rule', official: true },
    { text: 'Add supporting documents: Last Recorded AOM, Acceleration Letter, Camera Ready NOS, Endorsed Note', type: 'Process Rule', official: true },
    { text: 'Perform QC review before marking complete', type: 'Critical', official: true },
    { text: 'Wells Fargo / SPS / SLS: Use client-specific DUP template', type: 'Client-Specific', official: true },
    { text: 'Selene: Remove all references to “Agent”', type: 'Client-Specific', official: true },
    { text: 'Celink: Signature block must read “CIT Bank, N.A. by Compu-Link Corporation d/b/a Celink as its attorney in fact”', type: 'Client-Specific', official: true },
    { text: 'Bank of America: Remove BOA assignment language if original lender remains BOA', type: 'Client-Specific', official: true },
    { text: 'Fay Servicing: Signature & Notary must include “Fay Servicing, LLC as attorney in fact for (entity)”', type: 'Client-Specific', official: true }
  ],
  'accurint-pacer-scra': [
    { text: 'If something looks OFF / unusual → STOP & ASK FIRST', type: 'Critical', official: true },
    { text: 'Mandatory Accurint Screenshot named Accurint_Firstname Lastname', type: 'Critical', official: true },
    { text: 'Run PACER/SCRA on ALL DEFENDANTS from Relationship Tab', type: 'Process Rule', official: true },
    { text: 'Use FULL SSN (NO DASHES)', type: 'Process Rule', official: true },
    { text: 'Save to OPEN (WHITE) FILE ONLY', type: 'Process Rule', official: true },
    { text: 'Review BOTTOM to TOP', type: 'Reminder', official: true },
    { text: 'Skip if file On Hold, PACER done today, PACER within 3–5 days, or loan completed today', type: 'Warning', official: true },
    { text: 'Wells Fargo with no SSN: write “NO AVAILABLE SSN” — NO skip trace, NO Accurint', type: 'Client-Specific', official: true },
    { text: 'SCRA: Add SSN only if missing; Borrower = priority; no duplicate SSNs', type: 'Process Rule', official: true }
  ],
  'inbound-e-serve': [
    { text: 'Match case # across Email, Document, and Perfect Practice', type: 'Critical', official: true },
    { text: 'Screenshot Lit Process Drop', type: 'Process Rule', official: true },
    { text: 'Case Type Gen_Lit: Always copy genlit@alaw.net', type: 'Process Rule', official: true },
    { text: 'Priority: 1) 8.27 Sheet  2) Answered Queries  3) Previous Work', type: 'Reminder', official: true },
    { text: 'BofA MRT files: upload pleadings within 48 hours', type: 'Client-Specific', official: true },
    { text: 'If Zoom link in notice but missing in PP → enter/update it', type: 'Process Rule', official: true },
    { text: 'Transferred Out → STOP; Already Processed → SKIP; Don’t guess → ASK', type: 'Critical', official: true },
    { text: 'Case number not found: do not forward email; note it, tag, move to Can’t find folder', type: 'Warning', official: true }
  ],
  'acceleration-letters': [
    { text: 'Sale Date must MATCH ALL (when reporting to client)', type: 'Critical', official: true },
    { text: 'All Defendants/Borrowers on Relationship tab must receive an Accel letter', type: 'Process Rule', official: true },
    { text: 'Accel Sent date = iMail Date', type: 'Process Rule', official: true },
    { text: 'MUST include NOS', type: 'Critical', official: true },
    { text: 'If address differs between PP/Accel and NOS → follow the NOS document', type: 'Process Rule', official: true },
    { text: 'Pending Payoff / Invalid Accel / Incorrect Accel language → SKIP and report to client', type: 'Critical', official: true },
    { text: 'Do not change dates', type: 'Warning', official: true },
    { text: '“Notice of Acceleration of Maturity” is not acceptable', type: 'Warning', official: true }
  ],
  'fdl-drafting': [
    { text: 'OK to proceed even if Statement/Payoff expired', type: 'Information', official: true },
    { text: 'Timeline: Wells Fargo = 38 DAYS; Others = 35 DAYS', type: 'Process Rule', official: true },
    { text: 'Use whatever is in the AITNO field', type: 'Process Rule', official: true },
    { text: 'Date = NEXT BUSINESS DAY', type: 'Process Rule', official: true },
    { text: 'Match name EXACTLY to the note signatory', type: 'Critical', official: true },
    { text: 'AITNO blank = STOP', type: 'Critical', official: true },
    { text: 'Deceased (unless estate rules) = STOP', type: 'Warning', official: true },
    { text: '$0.00 amount in Payoff → skip and report', type: 'Warning', official: true },
    { text: 'HELOC Note/Mortgage → do not proceed under this process', type: 'Warning', official: true }
  ],
  'boarding-collections': [
    { text: 'For ALL tasks that have Boarding: ADD THE ADDRESS IN MAIN ADDRESS/PHONE with Location/Type = Property Address', type: 'Critical', official: true }
  ],
  'nod-via-imail': [
    { text: 'Add defendants as SEPARATE entries only', type: 'Process Rule', official: true },
    { text: 'No “All Other Occupants”', type: 'Critical', official: true },
    { text: 'Do not combine names even if same address', type: 'Critical', official: true },
    { text: 'Attach single-sided; Certified + Electronic Receipt + First Class', type: 'Process Rule', official: true },
    { text: 'Save receipt to Billing & Pleadings; note “Mailed NOD via iMail”; set priority Low', type: 'Process Rule', official: true }
  ],
  'mailing-nohs-imail': [
    { text: 'Use names & addresses exactly under “NOTICE OF HEARING ON FORECLOSURE DEED OF TRUST”', type: 'Process Rule', official: true },
    { text: 'Each party MUST be listed separately with an address', type: 'Critical', official: true },
    { text: 'No “All Other Occupants”; do not combine names', type: 'Critical', official: true },
    { text: 'Attach double-sided; Certified + Return Receipt; Mail Type = Notice of Hearing', type: 'Process Rule', official: true }
  ],
  'ga-federal-tax-lien': [
    { text: 'Federal Tax Liens are valid for 10 years — do not save older liens', type: 'Process Rule', official: true },
    { text: 'If cannot 100% rule out the lien belongs to our borrower → flag “Yes”', type: 'Critical', official: true },
    { text: 'Do not change an existing “YES” to “NO” without written management or attorney approval', type: 'Critical', official: true },
    { text: 'If PP notes indicate FTL → select Yes and send notice to IRS', type: 'Process Rule', official: true }
  ],
  'tx-federal-tax-lien': [
    { text: 'Federal Tax Liens are valid for 10 years — do not save older liens', type: 'Process Rule', official: true },
    { text: 'If cannot 100% rule out → flag “Yes” in NONJUD_WORKFLOW', type: 'Critical', official: true },
    { text: 'Do not change existing “YES” to “NO” without written approval', type: 'Critical', official: true }
  ]
};
