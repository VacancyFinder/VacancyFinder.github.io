/**
 * Original editorial pages: career guides for job seekers in Sri Lanka, and the Contact page. Same shape as the trust
 * pages in policies.ts, so the app and the prerendered HTML render them identically. Keep the advice general and
 * true — no invented statistics, salaries or legal claims beyond well-established basics.
 */
import { SITE_NAME } from "./paths";
import type { PolicyPage } from "./policies";

const SITE = "https://vacancyfinder.github.io";
const REPO = "https://github.com/VacancyFinder/VacancyFinder.github.io";
export const FALCON98_URL = "https://falcon-98.github.io";

export const CV_GUIDE: PolicyPage = {
  path: "/guides/cv-for-jobs-in-sri-lanka/",
  title: `How to Write a CV for Jobs in Sri Lanka (with a Checklist) | ${SITE_NAME}`,
  description:
    "A practical guide to writing a CV that gets shortlisted by Sri Lankan employers: structure, what to include, what to leave out, and how to tailor it for each vacancy.",
  h1: "How to write a CV for jobs in Sri Lanka",
  intro:
    "Most Sri Lankan employers shortlist candidates from the CV alone, often in under a minute and increasingly with an applicant tracking system (ATS) doing the first sort. A clear, honest, well-organised CV is the single biggest thing you control. This guide walks through a structure that works for most roles, from internships to senior positions.",
  sections: [
    {
      heading: "Keep it short and easy to scan",
      body: [
        "Aim for one page if you are a student or have less than three years of experience, and two pages at most for experienced roles. Recruiters skim, so the most relevant information should be visible in the top half of the first page.",
        "Use one simple font, consistent headings and plenty of white space. Avoid tables, text boxes, photos of text and heavy graphics: they look good to people but many applicant tracking systems cannot read them, so your details may never reach a recruiter.",
        "Save and send the CV as a PDF unless the employer asks for a Word file, and name it clearly, for example 'Nimal-Perera-CV.pdf'.",
      ],
    },
    {
      heading: "A structure that works for most roles",
      body: [
        "• Contact details: name, phone number, a professional email address, your town or city, and a LinkedIn or portfolio link if you have one. You do not need your NIC number, date of birth, religion or a photo unless the vacancy specifically asks for them.",
        "• Profile: two or three lines on who you are and what you are looking for, written for this vacancy rather than copied into every application.",
        "• Experience: most recent first, with job title, employer, location and dates, then three to five bullet points on what you achieved.",
        "• Education: degree or diploma, institution and year; A/L and O/L results are worth including early in your career and can be shortened later.",
        "• Skills: tools, technologies, languages (Sinhala, Tamil, English) and certifications that the vacancy mentions.",
        "• Projects, volunteering or achievements: especially useful for graduates and career changers.",
      ],
    },
    {
      heading: "Write achievements, not duties",
      body: [
        "A line such as 'Responsible for customer accounts' tells the reader very little. 'Managed 40 corporate accounts and reduced overdue payments by a quarter within a year' shows what you actually did and how well. Start each bullet with an action verb (led, built, improved, reduced, trained) and add a number wherever you honestly can: customers served, reports delivered, time saved, team size.",
        "If you are a student, the same idea applies to university projects, internships, society roles and part-time work. What did you build, organise or improve, and what was the result?",
      ],
    },
    {
      heading: "Tailor the CV to each vacancy",
      body: [
        "Read the job advert carefully and list the skills and requirements it repeats. Make sure the ones you genuinely have appear in your profile, skills and experience, using the same words the employer uses. This helps both the recruiter and any ATS keyword filter.",
        "You do not need to rewrite everything each time. Keep a longer master CV, then copy and trim it for each application so the most relevant experience comes first.",
      ],
    },
    {
      heading: "Common mistakes to avoid",
      body: [
        "• Spelling and grammar errors: ask someone else to proofread before you send it.",
        "• Unexplained gaps: a one-line note such as 'Career break to care for a family member' or 'Full-time study for CIMA' is better than silence.",
        "• Exaggeration: anything on your CV can be checked in an interview or reference call, so keep every claim accurate.",
        "• An unprofessional email address: create a simple one with your name if needed.",
        "• Sending the same generic CV to every vacancy.",
      ],
    },
    {
      heading: "Quick checklist before you apply",
      body: [
        "• Fits on one or two pages and reads clearly when skimmed.",
        "• Contact details are correct and your phone can take calls.",
        "• The profile and skills match the words in this job advert.",
        "• Every role has achievements, not just duties.",
        "• Saved as a clearly named PDF.",
        `When your CV is ready, browse the latest openings at ${SITE}/jobs/ and apply on each employer's own careers page.`,
      ],
    },
  ],
};

export const COVER_LETTER_GUIDE: PolicyPage = {
  path: "/guides/cover-letter/",
  title: `How to Write a Cover Letter That Gets Read | ${SITE_NAME}`,
  description:
    "When a cover letter is worth writing, how long it should be, and a simple four-paragraph structure for applications to Sri Lankan employers.",
  h1: "How to write a cover letter that gets read",
  intro:
    "Not every application asks for a cover letter, but when one is requested — or when a careers page lets you add a message — a short, specific letter can be the reason a recruiter opens your CV first. Here is how to write one without spending hours on it.",
  sections: [
    {
      heading: "When to write one",
      body: [
        "Write a cover letter when the vacancy asks for one, when you are changing careers, when you are applying for a role that is a step up, or when there is something your CV cannot explain on its own, such as relocating to Colombo or returning after a career break. If the application form has no place for it and the advert does not mention it, your CV can stand alone.",
      ],
    },
    {
      heading: "A simple four-paragraph structure",
      body: [
        "• Opening: the exact role you are applying for, where you saw it, and one sentence on why you are interested in this employer in particular.",
        "• Why you fit: two or three of the most important requirements in the advert, each matched with a concrete example from your experience or studies.",
        "• What you would bring: how you would contribute in the first months, or a skill that sets you apart from other applicants.",
        "• Close: thank the reader, say you would welcome an interview, and give your phone number and email again.",
      ],
    },
    {
      heading: "Keep it short and specific",
      body: [
        "Aim for 200 to 300 words: one screen, no scrolling. Address it to a named person if the advert gives one; otherwise 'Dear Hiring Manager' is fine. Avoid repeating your CV line by line. The letter's job is to connect your experience to this particular vacancy.",
        "Mention something real about the company: a product, a recent expansion, its work in your field. Generic praise that could apply to any employer is easy to spot.",
      ],
    },
    {
      heading: "Before you send it",
      body: [
        "• Check the company name and job title are correct — a letter addressed to a different employer is an instant rejection.",
        "• Read it aloud to catch awkward sentences.",
        "• Save it as a PDF with a clear name, or paste it into the application form's message box if that is what the form provides.",
        `Pair it with a strong CV: see our guide at ${SITE}/guides/cv-for-jobs-in-sri-lanka/.`,
      ],
    },
  ],
};

export const INTERVIEW_GUIDE: PolicyPage = {
  path: "/guides/job-interview-tips/",
  title: `Job Interview Tips: How to Prepare and What to Ask | ${SITE_NAME}`,
  description:
    "How to prepare for a job interview in Sri Lanka — researching the employer, answering common questions with examples, online interviews, and questions to ask at the end.",
  h1: "How to prepare for a job interview",
  intro:
    "An interview invitation means your CV has done its job. What happens next depends mostly on preparation: knowing the role, having clear examples ready, and arriving (or logging in) calm and on time. This guide covers the steps that make the biggest difference.",
  sections: [
    {
      heading: "Research the employer and the role",
      body: [
        "Read the job advert again and the company's own website: what it does, its main products or services, and any recent news. Prepare a one-sentence answer to 'Why do you want to work here?' that is specific to this employer.",
        "Note the three or four requirements the advert stresses most. Most interview questions will be built around those.",
      ],
    },
    {
      heading: "Prepare examples, not just answers",
      body: [
        "Many interviewers ask competency questions such as 'Tell me about a time you handled a difficult customer' or 'Describe a project that did not go to plan'. A reliable way to answer is the STAR method:",
        "• Situation: the context, in one or two sentences.",
        "• Task: what you were responsible for.",
        "• Action: what you did — say 'I', not only 'we'.",
        "• Result: what changed, with a number if possible, and what you learned.",
        "Prepare five or six examples that you can adapt: teamwork, a problem you solved, a deadline, a mistake you fixed, leading or helping others, and learning something new quickly.",
      ],
    },
    {
      heading: "Common questions to practise",
      body: [
        "• Tell me about yourself. (Keep it to about a minute: current role or studies, relevant experience, why this job.)",
        "• Why are you interested in this role and this company?",
        "• What are your strengths, and an area you are working to improve?",
        "• Where do you see yourself in a few years?",
        "• Why are you leaving your current job? (Stay positive about past employers.)",
        "• What are your salary expectations? (Research the range for the role and give a considered range, not a single number.)",
        "Practise out loud, ideally with a friend, so the answers sound natural rather than memorised.",
      ],
    },
    {
      heading: "Online and in-person interviews",
      body: [
        "For video interviews, test your camera, microphone and internet connection beforehand, choose a quiet place with a plain background, and keep your phone on silent. Log in five minutes early.",
        "For in-person interviews, plan your route and allow extra time for traffic. Bring a printed copy of your CV, your certificates if requested, and a pen. Dress one level smarter than the company's everyday dress code.",
      ],
    },
    {
      heading: "Questions to ask at the end",
      body: [
        "Asking good questions shows genuine interest. For example:",
        "• What would success look like in this role after six months?",
        "• How is the team structured, and who would I work with most closely?",
        "• What training or development opportunities are available?",
        "• What are the next steps in the hiring process, and when can I expect to hear back?",
      ],
    },
    {
      heading: "After the interview",
      body: [
        "Send a short thank-you email the same day, mentioning one thing you discussed. If you have not heard back by the date they gave, a polite follow-up after a few working days is perfectly acceptable.",
        `Looking for your next interview? Browse the latest openings at ${SITE}/jobs/.`,
      ],
    },
  ],
};

export const INTERNSHIP_GUIDE: PolicyPage = {
  path: "/guides/internships-in-sri-lanka/",
  title: `How to Find and Get an Internship in Sri Lanka | ${SITE_NAME}`,
  description:
    "Where Sri Lankan companies advertise internships and trainee programmes, when to start looking, and how students and graduates can stand out with little work experience.",
  h1: "How to find and get an internship in Sri Lanka",
  intro:
    "An internship is often the quickest route into a first job: many Sri Lankan companies hire their permanent staff from their own interns and trainees. Because applicants usually have little work experience, small details — a tidy CV, a relevant project, a prompt reply — make a big difference.",
  sections: [
    {
      heading: "Where internships are advertised",
      body: [
        "Large employers in banking, technology, apparel, telecoms and conglomerates advertise internships, trainee and graduate programmes on their own career pages, often in batches tied to university calendars. Rekiya collects these from employers' official career pages and lists them together, updated every 3 hours.",
        "Your university's career guidance unit, faculty notice boards and department staff also hear about openings early, and many industrial-placement programmes are arranged through them.",
        `See every internship currently open at ${SITE}/internships/.`,
      ],
    },
    {
      heading: "When to start looking",
      body: [
        "Start three to six months before you are free to work. Popular programmes fill quickly, and some employers open applications only once or twice a year. Check career pages regularly, or save a search on Rekiya so new matches are easy to spot.",
      ],
    },
    {
      heading: "How to stand out with little experience",
      body: [
        "• Lead with projects: a final-year project, a group assignment, a hackathon, or something you built or organised on your own. Explain what you did and the result.",
        "• Show relevant skills: list the tools and subjects the advert mentions — for example Excel, SQL, a programming language, accounting packages or design software — and only those you can actually use.",
        "• Include activities: society committees, sports captaincy, volunteering and part-time work all show reliability and teamwork.",
        "• Keep a simple portfolio or GitHub profile if you are in a technical or creative field.",
        "• Professional qualifications in progress (CIMA, CA Sri Lanka, ACCA, AAT, and similar) are worth listing with the level you have reached.",
      ],
    },
    {
      heading: "Applying and following up",
      body: [
        "Apply through the employer's official careers page and follow its instructions exactly: required documents, file formats and deadlines. Keep a short list of where you applied and when. If a programme gives an expected response date and it passes, a brief, polite follow-up email is reasonable.",
        "Genuine internships do not ask you to pay a fee to apply or to be placed. If anyone asks for money, read our guide to spotting job scams first.",
      ],
    },
    {
      heading: "Making the most of the internship",
      body: [
        "Treat it as a long interview: be on time, ask questions, take notes, and ask for feedback midway through. Keep a record of what you worked on so you can add concrete achievements to your CV afterwards, and stay in touch with your supervisor — they are often the first to hear about permanent openings.",
      ],
    },
  ],
};

export const SCAM_GUIDE: PolicyPage = {
  path: "/guides/spot-fake-job-offers/",
  title: `How to Spot Fake Job Offers and Recruitment Scams | ${SITE_NAME}`,
  description:
    "Warning signs of fake job adverts and recruitment scams — fees, too-good-to-be-true pay, pressure and requests for personal details — and how to check an offer is genuine.",
  h1: "How to spot fake job offers and recruitment scams",
  intro:
    "Fake job adverts and recruitment scams target people who are keen to find work, both for jobs in Sri Lanka and for jobs abroad. They usually want money or personal information. Knowing the warning signs protects you, and checking the vacancy on the employer's own website is the simplest defence.",
  sections: [
    {
      heading: "Warning signs",
      body: [
        "• You are asked to pay: a registration fee, training fee, 'processing' charge, uniform deposit or visa fee before you are hired. Genuine employers do not charge candidates to apply or to be hired.",
        "• The pay is far above what similar roles offer, for very little work or no experience.",
        "• You are offered a job without an interview, or after a short chat on a messaging app.",
        "• There is pressure to decide or pay immediately.",
        "• The contact uses a free email address or only a mobile number, and the company has no website or a website that does not mention the vacancy.",
        "• You are asked for bank details, card numbers, passwords or one-time codes (OTPs) early in the process.",
        "• The message is full of spelling mistakes or does not name the company clearly.",
      ],
    },
    {
      heading: "How to check a vacancy is genuine",
      body: [
        "Look for the same vacancy on the employer's official website or careers page. Rekiya only lists vacancies collected from employers' own career pages and sends you to that original listing to apply, so you can always see where an advert came from.",
        "If you are contacted directly, find the company's phone number or email on its official website (not from the message) and ask whether the vacancy and the person who contacted you are real.",
        "For jobs abroad, use only licensed foreign employment agencies. The Sri Lanka Bureau of Foreign Employment (SLBFE) publishes information on licensed agencies and safe migration; check its official website before you pay or sign anything.",
      ],
    },
    {
      heading: "Protect your personal information",
      body: [
        "Share your NIC number, passport, bank details or copies of certificates only once you have confirmed the employer is genuine and you are at the formal offer or onboarding stage. Never share passwords or OTP codes with anyone, for any reason.",
      ],
    },
    {
      heading: "If something seems wrong",
      body: [
        "Stop responding and do not send money or documents. Keep copies of messages and payment details. If you have lost money or shared banking details, contact your bank immediately and report the matter to the police. You can report a suspicious listing you saw on Rekiya through our contact page so we can check its source.",
        `Contact us: ${SITE}/contact/`,
      ],
    },
  ],
};

export const OFFER_GUIDE: PolicyPage = {
  path: "/guides/understanding-a-job-offer/",
  title: `Understanding a Job Offer in Sri Lanka: Salary, EPF, ETF and More | ${SITE_NAME}`,
  description:
    "What to check in a job offer letter in Sri Lanka — basic salary versus allowances, EPF and ETF contributions, probation, notice period and benefits — before you accept.",
  h1: "Understanding a job offer: what to check before you accept",
  intro:
    "Receiving an offer is exciting, but take a little time to read it properly before you sign. The details — how your pay is made up, your probation period, notice period and benefits — matter as much as the headline salary. This guide explains the common terms in Sri Lankan offer letters.",
  sections: [
    {
      heading: "Basic salary and allowances",
      body: [
        "Many offers split pay into a basic salary and allowances (for example transport, meals, phone or attendance). The split matters: statutory contributions such as EPF and ETF are generally calculated on earnings that include the basic salary, and some allowances may be conditional. Ask which parts are fixed and which depend on attendance or performance.",
        "Check whether the figure quoted is monthly or annual, gross (before deductions) or net (what reaches your bank account).",
      ],
    },
    {
      heading: "EPF and ETF",
      body: [
        "Most private-sector employees in Sri Lanka are covered by the Employees' Provident Fund (EPF) and the Employees' Trust Fund (ETF). Under the standard rates, the employer contributes 12% and the employee 8% of earnings to EPF, and the employer contributes 3% to ETF. These are retirement and welfare savings in your name, so it is worth confirming that your employer will register you and pay them.",
        "Rules and rates can change, and some categories of employment are treated differently, so check the current position with the employer or the official EPF and ETF sources if anything is unclear.",
      ],
    },
    {
      heading: "Probation, confirmation and notice",
      body: [
        "Offers often include a probation period, commonly three to six months, after which your employment is confirmed. Check how long it is, what is assessed, and whether pay or benefits change on confirmation.",
        "Look for the notice period — how much notice you and the employer must give to end the employment — and any restrictions on joining competitors after you leave.",
      ],
    },
    {
      heading: "Benefits and working conditions",
      body: [
        "• Working hours, shifts and whether the role is on-site, hybrid or remote.",
        "• Leave entitlement: annual, casual and medical leave.",
        "• Medical or insurance cover, and whether it includes family members.",
        "• Bonuses: whether they are guaranteed or performance-based, and how they are decided.",
        "• Training, study support or professional exam fees.",
        "• Transport, meals or other facilities provided at the workplace.",
      ],
    },
    {
      heading: "Asking questions and negotiating",
      body: [
        "It is normal to ask for clarification in writing before you accept. If the salary is below what you expected, explain your reasons politely — the market rate for the role, your skills, or a competing offer — and ask whether there is flexibility. Be realistic and courteous; a reasonable discussion rarely harms a genuine offer.",
        "Get the final terms in writing, keep a copy of your signed offer letter, and confirm your start date, reporting time and the documents to bring on your first day.",
      ],
    },
  ],
};

export const GUIDES: PolicyPage[] = [CV_GUIDE, COVER_LETTER_GUIDE, INTERVIEW_GUIDE, INTERNSHIP_GUIDE, SCAM_GUIDE, OFFER_GUIDE];

export const GUIDES_INDEX: PolicyPage = {
  path: "/guides/",
  title: `Career Guides for Job Seekers in Sri Lanka | ${SITE_NAME}`,
  description:
    "Free, practical career guides for job seekers in Sri Lanka: writing a CV and cover letter, preparing for interviews, finding internships, avoiding job scams and understanding a job offer.",
  h1: "Career guides",
  intro:
    "Practical, free advice for finding and getting a job in Sri Lanka, written by the Rekiya team. Each guide is short enough to read in a few minutes and focuses on steps you can act on today.",
  sections: GUIDES.map((g) => ({ heading: g.h1, body: [g.description, `Read the guide: ${SITE}${g.path}`] })),
};

export const CONTACT: PolicyPage = {
  path: "/contact/",
  title: `Contact Rekiya | ${SITE_NAME}`,
  description:
    "How to contact Rekiya: report a problem or an incorrect listing, ask for a listing to be corrected or removed, suggest a company to add, or get in touch with the team behind the site.",
  h1: "Contact us",
  intro:
    "Rekiya is run by a small team at Falcon 98. We read every message. Choose the option below that best matches what you need, so it reaches us with the right details.",
  sections: [
    {
      heading: "Report a problem or an incorrect listing",
      body: [
        "If a job listing is wrong, out of date, suspicious, or a page on the site doesn't work, open a report and include the page address:",
        `${REPO}/issues/new`,
      ],
    },
    {
      heading: "Employers: correct or remove a listing",
      body: [
        "Rekiya lists vacancies collected from employers' official career pages. If you represent an employer and want a listing corrected, or your company removed, send a request with your company name and careers page address and we will act on it promptly:",
        `${REPO}/issues/new`,
      ],
    },
    {
      heading: "Suggest a company to add",
      body: [
        "Know a Sri Lankan employer with its own careers page that we don't cover yet? Suggest it here:",
        `${REPO}/issues/new?template=suggest-company.yml`,
      ],
    },
    {
      heading: "About the team",
      body: [
        `Rekiya is a product of Falcon 98. Learn more about Falcon 98 and its other projects at ${FALCON98_URL}.`,
        "Please note that Rekiya does not handle job applications. To apply for a vacancy, use the Apply link on its page, which takes you to the employer's own website.",
      ],
    },
  ],
};

/** Editorial pages prerendered and routed like the trust pages. */
export const EDITORIAL_PAGES: PolicyPage[] = [GUIDES_INDEX, ...GUIDES, CONTACT];
