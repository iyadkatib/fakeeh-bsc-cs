# College programs website

College of Business, Technology & Innovation, Soliman Fakeeh University

Website revision: 16 December 2026
CS curriculum revision: 25 November 2026

## Upload to GitHub Pages

Extract this ZIP and upload **all its contents** to the existing GitHub repository root, replacing previous files. Keep `index.html` at the root. It is now the college programs home page. Upload the new HTML, CSS and JavaScript files together with all existing CS files, mapping CSVs, the logo and the Word specification. Allow GitHub Pages to rebuild, then refresh the browser.

## Program pages

- `index.html`: college programs home, with four selectable programs.
- `computer-science.html`: the complete existing Computer Science program.
- `cybersecurity.html`: Under development.
- `information-systems.html`: proposed IS degree with course catalogue, standards, benchmarks and downloadable program guide.
- `health-informatics.html`: Under development.

Each program links back to the programs home. Existing CS section URLs such as `index.html#study` continue to open the matching section in `computer-science.html`. CS course specifications, ETEC coverage, curriculum review, mapping files and download filenames retain their existing addresses. The CS curriculum data and Word specification are unchanged by this website navigation update.

## Information Systems
The IS draft uses ETEC Information Systems Version 2.1. Upload information-systems.html, is-courses.html, is.css, is.js, the IS PDF and all IS_ CSVs together with the home page and the existing files. Test both degree links after upload. No build step or external dependencies are needed.
 
## Computer Science curriculum

130 credits, four years and eight regular semesters. Semester totals: 17, 16, 16, 18, 18, 9, 18, 18. College Requirements: 9; Department Requirements: 36; required CS core: 61; technical electives: 9; capstones: 6; co-op: 9.

CS 451 Data Engineering and CS 455 Cloud Computing & DevOps are compulsory in Semester 8. CS 201 Data Structures is three credits with two supervised practical hours weekly. CS 430 Machine Learning and CS 403 Graphics and Interactive Techniques are three-credit electives. Required AI and HCI retain assessed ML, AI ethics and graphics foundations. The elective pool has 19 three-credit options, including Bioinformatics and Computational Biology, Information Retrieval and Natural Language Processing, Machine Learning Systems and MLOps, and Compiler Construction. Secure Software Engineering and Health Informatics remain electives.

CS 468 requires prior or concurrent CS 430 and CS 455. Students normally choose CS 430 in another elective slot. Co-op is the sole Semester 6 registration and continues through summer, with all 85 credits from Semesters 1–5 completed before entry. The two capstones remain in Semesters 7 and 8.

## Coverage and assessment

All 131 ETEC specific outcomes and 60 topics are allocated to required courses. CS 103 CLO 8 owns graph isomorphism and spanning-tree reasoning; CS 201 retains implementation and CS 220 develops advanced graph algorithms. All 17 ACM/IEEE CS Curricula CS Core areas retain 270 instructional hours allocated to compulsory courses. K3 and S4 second assessment points use required Data Engineering, so no program assessment depends on elective Machine Learning. The math/statistics allocation remains 20 credits and laboratory sciences 10, meeting ETEC's 30-credit essential allocation.

The curriculum-review.html page records the change and requirements review. The mappings describe planned coverage; approved resources, actual delivery, moderated assessment and attainment remain implementation evidence. The programme is a proposal and does not claim accreditation.

## Course sequence update 25 November 2026

CS 330 Theory of Computation moves to Semester 5, after Algorithms. CS 350 Human–Computer Interaction moves to Semester 7. CS 370 no longer requires prior or concurrent HCI; its existing interface-design and accessibility instruction supports the application project. CS 410 requires prior or concurrent CS 350, with relevant HCI teaching coordinated with project milestones. The course catalogue, prerequisite diagram, program specification and mapping order reflect the swap. All credit totals, 56 course CLO sets, 19 electives, ETEC coverage and ACM/IEEE CS Core allocations are unchanged.

## Global employer evidence update 4 December 2026

The rationale now cites the World Economic Forum Future of Jobs Report 2027, published 3 December 2026, for the 2027–2032 outlook. Pages 22, 35 and 43 support the jobs, skills-change and skills-growth evidence. The text distinguishes growth in digital/data roles from projected declines in web development and software testing, and connects the findings to broad CS foundations, AI, data, cybersecurity, practical work and adaptable professional skills. The Word evidence table and bibliography use the same updated reference. This is a source and rationale update; the curriculum, credits, course specifications and standards mappings are unchanged.

## Research methods sequence update 4 December 2026

CS 360 Research Methods in Computing is in Semester 4 and ISLM 101 Islamic Culture and Professional Values is in Semester 5. Both semesters remain at 18 credits; the program remains 130 credits. The existing research prerequisites and six CLOs are retained. Literature review, a bounded reproducible pilot, research ethics and individual defense remain assessed. Coordinate Semester 4 project deadlines and reinforce research methods in Semester 5 projects, co-op and capstones. The rationale distinguishes CMU’s Year 3 course, NUS’s selective research pathway, and MIT’s early UROP/later SuperUROP model. ETEC, ACM/IEEE and ABET coverage is unchanged.

## Information Systems · 13 December 2026
Business catalogue numbers are shown alongside provisional codes in the study plan. See IS_Business_Courses.csv. All Business courses use provisional BUS codes. Upload the IS pages, program guide and IS CSV files together. STAT 330 replaces MATH 320 in Semester 5. ARAB 101 is in Semester 3. BUS 201 is in Semester 4, before or concurrent with BUS 310. Business Intelligence and Digital Transformation. 130 credits with 87 before placement. Two different IS electives and one business elective. Replace the home page, both IS pages, IS guide, and all IS_ CSV files together.

## Shared study plan · 15 December 2026
Use the same study plan for Computer Science, Information Systems and future programs, including Cybersecurity and Health Informatics. Load styles.css followed by study-plan.css and defer study-plan.js. Copy the .iyears group and the adjacent .igrid from computer-science.html. Set data-yr on each semester card, link each course to its own catalogue and replace the CS dialog handler with the program's own course preview. Keep All years selected by default. Show semester totals, course credits and any summer registration in the relevant card.

## Course map for future programs
Use the Information Systems #course-map section and its adjacent #map-data JSON as the starting point for Cybersecurity and Health Informatics. Include styles.css, course-map.css and deferred course-map.js once. The module reads local JSON and works on GitHub Pages without a server API. Supply categories, semesters (year, credits, ordered course keys) and courses (code, name, category, slug, prerequisites and together arrays). Place same-term pairs next to one another. Use note for registration instructions, requiresTerms for placement eligibility and choices for each elective slot. Include the available electives as course records. Handle the course-preview event in the program's catalogue script to open the course identified by event.detail. Update the map data when changing a curriculum.

## Teaching and assessment update · December 2026

The CS and IS program menus link to teaching plans and potential partners. Both the course previews and specification pages include the review. The two programs share teaching.css and teaching.js. Load both files when adding future programs. Use a unique program-specific course identifier when combining lists. BUS 401 has different meanings in the two existing programs.

The PDF teaching guide and the two CSV exports per program are proposals for faculty review. They supplement the original program documents. No credits, prerequisites, study plan, accreditation mapping or Business Department specifications were changed. The 13 IS business offerings await departmental material. Islamic Culture has no assigned reading.

To publish, upload the extracted contents at the same level as index.html. Preserve all filenames and folders, including the logo, data files and stylesheets.
