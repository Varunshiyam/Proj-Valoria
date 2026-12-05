export type ProgrammeId = 'valoria-genesis' | 'valoria-nextgen';

export interface ProgrammeMetadataField {
  label: string;
  value: string;
}

export interface ProgrammeBlock {
  type: 'paragraph' | 'bullets' | 'numbered' | 'callout' | 'table' | 'subheading';
  text?: string;
  label?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
}

export interface ProgrammeSubsection {
  id: string;
  code?: string;
  title: string;
  blocks: ProgrammeBlock[];
}

export interface ProgrammeSection {
  id: string;
  number: string;
  title: string;
  blocks: ProgrammeBlock[];
  subsections?: ProgrammeSubsection[];
}

export interface ProgrammeDeclaration {
  organization: string;
  tagline: string;
  fields: ProgrammeMetadataField[];
  controlNote?: string;
}

export interface ProgrammeFramework {
  id: ProgrammeId;
  navLabel: string;
  documentTitle: string;
  subtitle: string;
  badgeText: string;
  documentVersion?: string;
  metadata: ProgrammeMetadataField[];
  sections: ProgrammeSection[];
  declaration: ProgrammeDeclaration;
}

export const PROGRAMME_FRAMEWORKS: Record<ProgrammeId, ProgrammeFramework> = {
  'valoria-genesis': {
    id: 'valoria-genesis',
    navLabel: 'Valoria Genesis Program',
    documentTitle: 'VALORIA GENESIS',
    subtitle:
      'Corporate Readiness, Technical Apprenticeship & Industry Solution Engineering Program',
    badgeText: 'Official Program Framework',
    metadata: [
      { label: 'Offered by', value: 'Valoria Technology' },
      {
        label: 'Program Classification',
        value: 'Professional Development & Corporate Readiness Initiative',
      },
      { label: 'Program Duration', value: '3 Months / 6 Months' },
      {
        label: 'Program Delivery',
        value: 'Structured Technical Apprenticeship and Project-Based Engineering',
      },
      {
        label: 'Eligibility',
        value:
          'Undergraduate engineering students and eligible graduates, subject to the applicable cohort requirements.',
      },
    ],
    sections: [
      {
        id: 'genesis-1',
        number: '1',
        title: 'Official Program Description',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria Genesis is a structured Corporate Readiness and Professional Development Program instituted by Valoria Technology, designed to equip aspiring technology professionals with practical engineering capabilities, industry-oriented technical competencies readiness.',
          },
          {
            type: 'paragraph',
            text: 'The program integrates a structured Technical Apprenticeship framework with Industry Solution Engineering, enabling selected candidates to adapt to contemporary technologies, strengthen their technical foundations, and apply acquired knowledge through the design, development, implementation, and documentation of practical software and technology solutions.',
          },
          {
            type: 'paragraph',
            text: 'Through guided technical learning, practical assignments, collaborative development environments, and project-based engineering activities, participants are provided with an opportunity to gain exposure to professional technology workflows, engineering methodologies, development practices, and industry-aligned solution delivery.',
          },
          {
            type: 'paragraph',
            text: 'Valoria Genesis is structured to bridge the gap between academic or existing professional knowledge and the practical expectations of technology-driven workplaces.',
          },
        ],
      },
      {
        id: 'genesis-2',
        number: '2',
        title: 'Program Structure & Learning Framework',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Valoria Genesis Program comprises two principal developmental components:',
          },
        ],
        subsections: [
          {
            id: 'genesis-2a',
            code: 'A',
            title: 'Technical Apprenticeship – Workforce Learning & Development',
            blocks: [
              {
                type: 'paragraph',
                text: "The Technical Apprenticeship component focuses on developing the candidate's technical capabilities through structured learning, guided technical exercises, technology adaptation, and practical implementation.",
              },
              {
                type: 'paragraph',
                text: 'Participants will undertake relevant technical learning activities across their assigned specialization, which may include software engineering, artificial intelligence, machine learning, data engineering, cloud computing, enterprise platforms, and other applicable technology domains.',
              },
              {
                type: 'paragraph',
                text: 'This component is intended to develop:',
              },
              {
                type: 'bullets',
                items: [
                  'Technical proficiency and technology adaptability.',
                  'Understanding of contemporary engineering practices.',
                  'Practical implementation and problem-solving capabilities.',
                  'Familiarity with development tools, platforms, and workflows.',
                  'Professional collaboration and technical communication.',
                ],
              },
            ],
          },
          {
            id: 'genesis-2b',
            code: 'B',
            title: 'Industry Solution Engineering – Project-Based Work Experience',
            blocks: [
              {
                type: 'paragraph',
                text: "Upon or alongside the prescribed technical learning stages, participants will undertake assigned industry-oriented engineering projects under the program's designated project structure.",
              },
              {
                type: 'paragraph',
                text: 'This component emphasizes the practical application of technical knowledge through solution architecture, development, implementation, testing, documentation, version control, collaborative engineering, and project delivery.',
              },
              {
                type: 'paragraph',
                text: 'Participants will be evaluated on their ability to translate technical requirements into functional solutions and demonstrate professional engineering practices.',
              },
              {
                type: 'paragraph',
                text: 'The project component is intended to develop:',
              },
              {
                type: 'bullets',
                items: [
                  'Practical industry-oriented engineering experience.',
                  'Software and technology solution development capabilities.',
                  'Collaborative project execution and contribution.',
                  'Technical documentation and implementation practices.',
                  'Accountability, problem-solving, and delivery discipline.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'genesis-3',
        number: '3',
        title: 'Program Duration',
        blocks: [
          {
            type: 'paragraph',
            text: "Valoria Genesis shall be conducted over either a three (3) month or six (6) month duration, as specified in the candidate's official selection confirmation or program enrollment documentation.",
          },
          {
            type: 'paragraph',
            text: 'The applicable duration, learning schedule, technical specialization, project allocation, assessment requirements, and completion milestones shall be communicated by Valoria Technology before or at the commencement of the program.',
          },
          {
            type: 'paragraph',
            text: 'Participants are expected to fulfil the prescribed learning activities, project responsibilities, attendance requirements, assessments, and other applicable program obligations throughout their respective enrollment periods.',
          },
        ],
      },
      {
        id: 'genesis-4',
        number: '4',
        title: 'Certification & Recognition Framework',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria Technology shall provide two distinct certifications based on the successful completion of the respective program components.',
          },
        ],
        subsections: [
          {
            id: 'genesis-4a',
            code: 'A',
            title: 'Workforce Learning & Development Certification',
            blocks: [
              {
                type: 'paragraph',
                text: 'Participants who successfully complete the prescribed Technical Apprenticeship component, including the applicable learning modules, practical assignments, assessments, and evaluation requirements, shall be eligible to receive the:',
              },
              {
                type: 'callout',
                label: 'Credential Awarded',
                text: 'Workforce Learning & Development Certificate',
              },
              {
                type: 'paragraph',
                text: 'This certificate recognizes the successful completion of the structured technical learning and workforce development component under Valoria Genesis.',
              },
            ],
          },
          {
            id: 'genesis-4b',
            code: 'B',
            title: 'Work Experience Certification',
            blocks: [
              {
                type: 'paragraph',
                text: 'Participants who successfully complete their assigned Industry Solution Engineering project, fulfil the prescribed project deliverables, and satisfy the applicable technical and performance evaluation criteria shall be eligible to receive the:',
              },
              {
                type: 'callout',
                label: 'Credential Awarded',
                text: 'Work Experience Certificate',
              },
              {
                type: 'paragraph',
                text: 'The certificate shall specify the relevant project engagement and the corresponding program duration of three (3) or six (6) months, as applicable, subject to verified participation and successful completion.',
              },
              {
                type: 'paragraph',
                text: "The Work Experience Certificate recognizes the candidate's verified project-based engineering participation and completion within the Valoria Genesis framework.",
              },
            ],
          },
          {
            id: 'genesis-4-conditions',
            title: 'Certification Conditions',
            blocks: [
              {
                type: 'bullets',
                items: [
                  'Both certifications are subject to independent eligibility and completion requirements.',
                  'Completion of one component does not automatically establish eligibility for the other certification.',
                  'Certificates shall be issued only after the relevant evaluation and verification procedures have been completed.',
                  'Participation without fulfilling the prescribed completion criteria shall not automatically entitle a candidate to either certification.',
                  'Valoria Technology reserves the right to withhold certification where material non-compliance, misrepresentation, or failure to satisfy the prescribed requirements is established.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'genesis-5',
        number: '5',
        title: 'Corporate Readiness & Professional Development Objectives',
        blocks: [
          {
            type: 'paragraph',
            text: "Valoria Genesis is intended to develop participants' readiness for technology-oriented professional environments through structured technical exposure and practical engineering engagement.",
          },
          {
            type: 'paragraph',
            text: "The program seeks to strengthen the candidate's ability to:",
          },
          {
            type: 'bullets',
            items: [
              'Adapt to evolving technologies and professional engineering environments.',
              'Understand and implement industry-oriented technical solutions.',
              'Contribute effectively to collaborative development projects.',
              'Follow professional development practices and project delivery standards.',
              'Demonstrate technical accountability, communication, and problem-solving capabilities.',
            ],
          },
        ],
      },
      {
        id: 'genesis-6',
        number: '6',
        title: 'Legal Nature & Program Disclaimers',
        blocks: [],
        subsections: [
          {
            id: 'genesis-6-1',
            code: '6.1',
            title: 'Nature of the Program',
            blocks: [
              {
                type: 'paragraph',
                text: 'Valoria Genesis is a corporate readiness, technical learning, and project-based professional development initiative offered by Valoria Technology. Participation in the program shall be governed by the applicable enrollment documentation, program policies, and terms and conditions communicated to the candidate.',
              },
            ],
          },
          {
            id: 'genesis-6-2',
            code: '6.2',
            title: 'No Guarantee of Employment',
            blocks: [
              {
                type: 'paragraph',
                text: 'Participation in or successful completion of Valoria Genesis shall not constitute an offer of employment, an assurance of recruitment, or a guarantee of placement with Valoria Technology or any third-party organization. Employment opportunities, if any, shall be subject to separate recruitment processes and applicable eligibility requirements.',
              },
            ],
          },
          {
            id: 'genesis-6-3',
            code: '6.3',
            title: 'Nature of Technical Apprenticeship',
            blocks: [
              {
                type: 'paragraph',
                text: 'The Technical Apprenticeship referred to in this program description represents a structured technical learning and development component within Valoria Genesis. It shall not be construed as a statutory apprenticeship engagement under the Apprentices Act, 1961, unless separately established through the applicable statutory registration, contract, and compliance requirements.',
              },
            ],
          },
          {
            id: 'genesis-6-4',
            code: '6.4',
            title: 'Nature of Work Experience Certification',
            blocks: [
              {
                type: 'paragraph',
                text: 'The Work Experience Certificate acknowledges verified project-based participation and successful completion within the program. It shall not, by itself, be interpreted as proof of regular employment, payroll employment, or an employer-employee relationship with Valoria Technology.',
              },
            ],
          },
          {
            id: 'genesis-6-5',
            code: '6.5',
            title: 'Certification Limitations',
            blocks: [
              {
                type: 'paragraph',
                text: 'Certifications issued under Valoria Genesis are internal program completion credentials awarded by Valoria Technology. They shall not be represented as government-issued qualifications, university degrees, statutory professional licences, or independently accredited academic credentials unless such recognition is separately and expressly established.',
              },
            ],
          },
          {
            id: 'genesis-6-6',
            code: '6.6',
            title: 'Performance & Completion Requirements',
            blocks: [
              {
                type: 'paragraph',
                text: "Certification is conditional upon the candidate's satisfactory participation, fulfilment of assigned responsibilities, successful assessments, project deliverables, and compliance with applicable program policies. Mere enrollment or attendance shall not guarantee certification.",
              },
            ],
          },
          {
            id: 'genesis-6-7',
            code: '6.7',
            title: 'Project Ownership & Confidentiality',
            blocks: [
              {
                type: 'paragraph',
                text: 'All project-related intellectual property, source code, technical documentation, designs, confidential information, and deliverables shall be governed by the applicable project assignment terms, intellectual property provisions, and confidentiality agreements communicated by Valoria Technology. Participants shall not disclose or distribute restricted project information without appropriate authorization.',
              },
            ],
          },
          {
            id: 'genesis-6-8',
            code: '6.8',
            title: 'Program Modifications',
            blocks: [
              {
                type: 'paragraph',
                text: "Valoria Technology reserves the right to reasonably modify the program curriculum, technical tools, project assignments, evaluation methodologies, learning schedules, and delivery arrangements where necessary to maintain program relevance and operational effectiveness. Material changes affecting a candidate's enrollment obligations shall be communicated through appropriate channels.",
              },
            ],
          },
          {
            id: 'genesis-6-9',
            code: '6.9',
            title: 'Candidate Conduct & Compliance',
            blocks: [
              {
                type: 'paragraph',
                text: 'All participants shall maintain professional conduct, adhere to applicable organizational policies, respect confidentiality obligations, and comply with the prescribed technical, ethical, and operational standards throughout their participation.',
              },
            ],
          },
        ],
      },
      {
        id: 'genesis-7',
        number: '7',
        title: 'Program Governance',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria Technology shall oversee the administration, technical learning framework, project allocation, candidate evaluation, completion verification, and certification processes associated with Valoria Genesis.',
          },
          {
            type: 'paragraph',
            text: 'The program shall be administered in accordance with the applicable policies and documentation established by Valoria Technology. All participants shall be responsible for reviewing and complying with the program requirements communicated during enrollment.',
          },
        ],
      },
      {
        id: 'genesis-8',
        number: '8',
        title: 'Official Declaration',
        blocks: [
          {
            type: 'paragraph',
            text: "Valoria Genesis represents Valoria Technology's commitment to developing technology-capable professionals through structured technical learning, practical engineering exposure, and industry-oriented solution development.",
          },
          {
            type: 'paragraph',
            text: 'The initiative seeks to transform foundational knowledge and professional potential into demonstrable technical capabilities, fostering a culture of continuous learning, engineering excellence, innovation, and workplace readiness.',
          },
        ],
      },
    ],
    declaration: {
      organization: 'VALORIA TECHNOLOGY',
      tagline: 'Where Vision Becomes Technology.',
      fields: [
        { label: 'Program', value: 'Valoria Genesis' },
        {
          label: 'Classification',
          value: 'Corporate Readiness & Professional Development Initiative',
        },
        { label: 'Official Program Duration', value: '3 Months / 6 Months' },
      ],
    },
  },

  'valoria-nextgen': {
    id: 'valoria-nextgen',
    navLabel: 'Valoria NextGen Program',
    documentTitle: 'VALORIA NEXTGEN',
    subtitle:
      'Six-Month Internship, Performance Assessment & Full-Time Employment Programme',
    badgeText: 'Official Programme Framework & Candidate Engagement Policy',
    documentVersion: '1.0',
    metadata: [
      { label: 'Offered by', value: 'Valoria Technology' },
      {
        label: 'Programme Classification',
        value: 'Internship-to-Employment & Professional Workforce Development Initiative',
      },
      { label: 'Programme Duration', value: 'Six (6) Months' },
      { label: 'Employment Pathway', value: 'Performance-Based Full-Time Employment' },
      { label: 'Programme Categories', value: 'Gen 1 | Gen 2 | Gen 3' },
      {
        label: 'Document Type',
        value: 'Official Programme Framework & Candidate Engagement Policy',
      },
      { label: 'Document Version', value: '1.0' },
    ],
    sections: [
      {
        id: 'nextgen-1',
        number: '1',
        title: 'Official Programme Description',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria NextGen is a structured six-month Internship-to-Employment Programme instituted by Valoria Technology to identify, develop, evaluate, and recruit emerging technology professionals through practical engineering engagement, professional development, and performance-based assessment.',
          },
          {
            type: 'paragraph',
            text: 'The programme is designed to provide selected candidates with an opportunity to develop their technical competencies, work within collaborative engineering environments, contribute to practical technology solutions, and demonstrate their professional capabilities through structured project assignments.',
          },
          {
            type: 'paragraph',
            text: 'Unlike conventional short-term internship initiatives, Valoria NextGen is designed with a defined employment transition pathway. Candidates who successfully fulfil the programme requirements and meet the prescribed performance standards shall be considered for full-time employment with Valoria Technology in accordance with the employment conversion framework specified in this document.',
          },
          {
            type: 'paragraph',
            text: 'The programme follows a performance-based classification system comprising three professional grades:',
          },
          {
            type: 'bullets',
            items: ['Gen 1', 'Gen 2', 'Gen 3'],
          },
          {
            type: 'paragraph',
            text: "Each grade corresponds to a predefined annual compensation range, determined by the candidate's demonstrated technical proficiency, project contributions, problem-solving capabilities, professional conduct, and overall evaluation results.",
          },
          {
            type: 'paragraph',
            text: 'Valoria NextGen aims to transform emerging engineering talent into capable technology professionals through practical experience, structured assessment, and employment opportunities.',
          },
        ],
      },
      {
        id: 'nextgen-2',
        number: '2',
        title: 'Programme Objectives',
        blocks: [
          {
            type: 'paragraph',
            text: 'The principal objectives of Valoria NextGen are to:',
          },
          {
            type: 'numbered',
            items: [
              'Identify technically capable and professionally motivated candidates.',
              'Develop practical engineering and technology implementation capabilities.',
              'Provide exposure to organizational development practices and collaborative project environments.',
              'Evaluate candidates through measurable technical and professional performance indicators.',
              'Establish a transparent performance-based employment classification framework.',
              'Provide qualifying candidates with full-time employment opportunities at Valoria Technology.',
              "Develop a sustainable professional workforce aligned with the organization's technology and business objectives.",
            ],
          },
        ],
      },
      {
        id: 'nextgen-3',
        number: '3',
        title: 'Programme Structure',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria NextGen shall be conducted over a continuous period of six (6) months, divided into the following developmental stages.',
          },
        ],
        subsections: [
          {
            id: 'nextgen-3-1',
            code: '3.1',
            title: 'Stage I – Technical Orientation & Professional Integration',
            blocks: [
              {
                type: 'paragraph',
                text: "The initial stage focuses on introducing selected candidates to the organization's technical environment, development methodologies, operational expectations, and professional standards.",
              },
              { type: 'paragraph', text: 'Activities may include:' },
              {
                type: 'bullets',
                items: [
                  'Organizational and programme orientation.',
                  'Technical environment setup.',
                  'Introduction to assigned technology specializations.',
                  'Engineering tools, platforms, and development workflows.',
                  'Professional communication and collaboration practices.',
                  'Initial technical assessments.',
                ],
              },
            ],
          },
          {
            id: 'nextgen-3-2',
            code: '3.2',
            title: 'Stage II – Technical Development & Applied Engineering',
            blocks: [
              {
                type: 'paragraph',
                text: 'Candidates shall undertake structured technical development activities relevant to their assigned specialization.',
              },
              { type: 'paragraph', text: 'The learning and implementation domains may include:' },
              {
                type: 'bullets',
                items: [
                  'Software Engineering and Application Development.',
                  'Artificial Intelligence and Machine Learning.',
                  'Data Engineering and Analytics.',
                  'Cloud Computing and Infrastructure.',
                  'Enterprise Technology Platforms.',
                  'Cybersecurity and Application Security.',
                  'Other technology domains identified by Valoria Technology.',
                ],
              },
              {
                type: 'paragraph',
                text: "The organization may assign technical exercises, practical assessments, development tasks, and implementation activities to evaluate the candidate's progress.",
              },
            ],
          },
          {
            id: 'nextgen-3-3',
            code: '3.3',
            title: 'Stage III – Industry Solution Engineering',
            blocks: [
              {
                type: 'paragraph',
                text: 'Candidates shall participate in assigned engineering projects involving practical technology implementation.',
              },
              { type: 'paragraph', text: 'Responsibilities may include:' },
              {
                type: 'bullets',
                items: [
                  'Understanding project requirements.',
                  'Solution architecture and technical planning.',
                  'Software and application development.',
                  'Testing and debugging.',
                  'Source-code management and version control.',
                  'Technical documentation.',
                  'Collaborative development and project execution.',
                  'Implementation and delivery of assigned solutions.',
                ],
              },
              {
                type: 'paragraph',
                text: 'All project assignments shall be governed by the applicable technical instructions, confidentiality requirements, intellectual property provisions, and organizational policies.',
              },
            ],
          },
          {
            id: 'nextgen-3-4',
            code: '3.4',
            title: 'Stage IV – Performance Evaluation & Employment Transition',
            blocks: [
              {
                type: 'paragraph',
                text: 'During the final stage, candidates shall undergo a comprehensive performance assessment.',
              },
              {
                type: 'paragraph',
                text: 'The assessment shall consider technical capability, project execution, quality of deliverables, professional conduct, communication, and overall organizational contribution.',
              },
              {
                type: 'paragraph',
                text: 'Based on the final verified evaluation, qualifying candidates shall be assigned to one of the following professional grades:',
              },
              {
                type: 'bullets',
                items: ['Gen 1', 'Gen 2', 'Gen 3'],
              },
              {
                type: 'paragraph',
                text: "The assigned grade shall determine the applicable annual compensation range for the candidate's full-time employment offer.",
              },
            ],
          },
        ],
      },
      {
        id: 'nextgen-4',
        number: '4',
        title: 'Performance Classification Framework',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria NextGen adopts a three-level professional classification structure.',
          },
          {
            type: 'paragraph',
            text: 'The classifications are intended to recognize the candidate’s demonstrated capabilities and readiness for full-time professional responsibilities.',
          },
        ],
        subsections: [
          {
            id: 'nextgen-4-1',
            code: '4.1',
            title: 'Gen 1 – Professional Engineering Associate',
            blocks: [
              {
                type: 'callout',
                label: 'Compensation Band',
                text: 'Annual Compensation Range: ₹4.5 LPA – ₹6 LPA',
              },
              {
                type: 'paragraph',
                text: 'Gen 1 represents candidates who successfully demonstrate the foundational technical and professional capabilities required for entry-level engineering responsibilities.',
              },
              { type: 'paragraph', text: 'Evaluation considerations include:' },
              {
                type: 'bullets',
                items: [
                  'Fundamental technical proficiency.',
                  'Ability to execute assigned development tasks.',
                  'Understanding of engineering workflows.',
                  'Basic problem-solving capabilities.',
                  'Satisfactory project participation.',
                  'Professional communication and collaboration.',
                  'Compliance with organizational standards.',
                ],
              },
            ],
          },
          {
            id: 'nextgen-4-2',
            code: '4.2',
            title: 'Gen 2 – Advanced Engineering Professional',
            blocks: [
              {
                type: 'callout',
                label: 'Compensation Band',
                text: 'Annual Compensation Range: ₹6.5 LPA – ₹8 LPA',
              },
              {
                type: 'paragraph',
                text: 'Gen 2 represents candidates who demonstrate advanced technical competence, independent execution capabilities, and consistent contributions to assigned engineering projects.',
              },
              { type: 'paragraph', text: 'Evaluation considerations include:' },
              {
                type: 'bullets',
                items: [
                  'Strong technical implementation capabilities.',
                  'Independent problem-solving and debugging.',
                  'Ability to design and implement functional solutions.',
                  'Consistent project contributions and delivery.',
                  'Understanding of development architecture and best practices.',
                  'Effective technical communication.',
                  'Professional accountability and collaborative execution.',
                ],
              },
            ],
          },
          {
            id: 'nextgen-4-3',
            code: '4.3',
            title: 'Gen 3 – High-Performance Engineering Professional',
            blocks: [
              {
                type: 'callout',
                label: 'Compensation Band',
                text: 'Annual Compensation Range: ₹8.5 LPA – ₹12 LPA',
              },
              {
                type: 'paragraph',
                text: 'Gen 3 represents candidates who demonstrate exceptional technical capabilities, strong engineering judgment, independent solution ownership, and significant contributions to project outcomes.',
              },
              { type: 'paragraph', text: 'Evaluation considerations include:' },
              {
                type: 'bullets',
                items: [
                  'Advanced technical and architectural proficiency.',
                  'Independent ownership of complex engineering tasks.',
                  'Strong analytical and problem-solving capabilities.',
                  'High-quality project implementation and delivery.',
                  'Ability to identify and improve technical processes.',
                  'Leadership, collaboration, and mentoring capabilities where applicable.',
                  'Exceptional accountability and professional maturity.',
                ],
              },
            ],
          },
          {
            id: 'nextgen-4-4',
            code: '4.4',
            title: 'Compensation Classification Table',
            blocks: [
              {
                type: 'table',
                headers: ['Professional Grade', 'Annual CTC Range'],
                rows: [
                  ['Gen 1', '₹4,50,000 – ₹6,00,000'],
                  ['Gen 2', '₹6,50,000 – ₹8,00,000'],
                  ['Gen 3', '₹8,50,000 – ₹12,00,000'],
                ],
              },
              {
                type: 'paragraph',
                text: 'The above figures represent annual Cost to Company (CTC) ranges.',
              },
              {
                type: 'paragraph',
                text: 'The actual compensation offered within the applicable grade shall be determined by Valoria Technology based on the final evaluation score, assigned role, demonstrated capabilities, business requirements, and approved compensation structure.',
              },
              {
                type: 'paragraph',
                text: 'The exact annual CTC, salary components, applicable deductions, benefits, and payment terms shall be expressly stated in the individual employment offer and appointment letter.',
              },
              {
                type: 'paragraph',
                text: 'The stated ranges are not representations of monthly take-home salary.',
              },
            ],
          },
        ],
      },
      {
        id: 'nextgen-6',
        number: '6',
        title: 'Full-Time Employment Transition',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria NextGen is structured as an internship-to-employment initiative.',
          },
          {
            type: 'paragraph',
            text: 'Valoria Technology intends to offer full-time employment to candidates who successfully complete the six-month programme and satisfy the prescribed employment conversion requirements.',
          },
        ],
        subsections: [
          {
            id: 'nextgen-6-1',
            code: '6.1',
            title: 'Employment Eligibility',
            blocks: [
              {
                type: 'paragraph',
                text: 'A candidate shall be eligible for full-time employment consideration upon fulfilling all the following requirements:',
              },
              {
                type: 'numbered',
                items: [
                  'Successful completion of the prescribed six-month internship period.',
                  'Satisfactory participation in assigned technical and project activities.',
                  'Achievement of the minimum final evaluation score of 60/100 under the published grading framework.',
                  'Successful completion of applicable technical and professional assessments.',
                  'Verification of academic, identity, and other information submitted during recruitment.',
                  'Compliance with applicable organizational policies, confidentiality obligations, and professional conduct standards.',
                  'Suitability for the available full-time engineering role.',
                ],
              },
            ],
          },
          {
            id: 'nextgen-6-2',
            code: '6.2',
            title: 'Employment Offer Commitment',
            blocks: [
              {
                type: 'paragraph',
                text: 'Candidates who fulfil the above employment conversion requirements shall be offered full-time employment by Valoria Technology, subject to verification and the applicable role and employment conditions.',
              },
              {
                type: 'paragraph',
                text: "The assigned Gen classification shall determine the compensation band applicable to the candidate's employment offer.",
              },
              { type: 'paragraph', text: 'The employment offer shall specify:' },
              {
                type: 'bullets',
                items: [
                  'Official designation.',
                  'Assigned professional grade.',
                  'Department or technical specialization.',
                  'Annual CTC.',
                  'Salary structure and applicable benefits.',
                  'Employment commencement date.',
                  'Reporting structure.',
                  'Working arrangements.',
                  'Applicable employment policies.',
                  'Probationary conditions, if any.',
                ],
              },
            ],
          },
          {
            id: 'nextgen-6-3',
            code: '6.3',
            title: 'Employment Documentation',
            blocks: [
              {
                type: 'paragraph',
                text: 'The transition from internship engagement to full-time employment shall be formalized through a separate written Employment Offer and Appointment Letter.',
              },
              {
                type: 'paragraph',
                text: 'The full-time employment relationship shall commence from the effective date stated in the appointment letter.',
              },
              {
                type: 'paragraph',
                text: 'Completion of the internship shall not, by itself, be treated as commencement of the full-time employment relationship before the stated employment commencement date.',
              },
            ],
          },
          {
            id: 'nextgen-6-4',
            code: '6.4',
            title: 'Non-Conversion Circumstances',
            blocks: [
              {
                type: 'paragraph',
                text: 'Where a candidate fails to achieve the minimum performance standard, fails verification, commits material misconduct, or does not fulfil the prescribed employment requirements, Valoria Technology may decline employment conversion by communicating the relevant decision and reasons.',
              },
              {
                type: 'paragraph',
                text: 'Such a decision shall be made in accordance with the applicable programme terms and legal requirements.',
              },
            ],
          },
        ],
      },
      {
        id: 'nextgen-7',
        number: '7',
        title: 'Internship Engagement Terms',
        blocks: [],
        subsections: [
          {
            id: 'nextgen-7-1',
            code: '7.1',
            title: 'Internship Duration',
            blocks: [
              {
                type: 'paragraph',
                text: "The internship shall have a prescribed duration of six (6) months, commencing on the official start date communicated in the candidate's Internship Offer or Internship Agreement.",
              },
              {
                type: 'paragraph',
                text: 'The commencement date and scheduled completion date shall be recorded in the individual engagement documentation.',
              },
            ],
          },
          {
            id: 'nextgen-7-2',
            code: '7.2',
            title: 'Internship Responsibilities',
            blocks: [
              { type: 'paragraph', text: 'Candidates shall be required to:' },
              {
                type: 'bullets',
                items: [
                  'Participate in assigned technical activities.',
                  'Complete allocated engineering tasks.',
                  'Contribute to designated projects.',
                  'Maintain appropriate development and project records.',
                  'Attend prescribed reviews and assessments.',
                  'Follow technical and operational instructions.',
                  'Maintain professional conduct throughout the engagement.',
                ],
              },
            ],
          },
          {
            id: 'nextgen-7-3',
            code: '7.3',
            title: 'Internship Stipend',
            blocks: [
              {
                type: 'paragraph',
                text: 'Any stipend payable during the internship period, together with its amount, payment frequency, eligibility conditions, and applicable deductions, shall be expressly specified in the individual Internship Agreement.',
              },
              {
                type: 'paragraph',
                text: 'No stipend amount or payment entitlement shall be inferred from the full-time annual CTC ranges stated in this programme document.',
              },
              {
                type: 'paragraph',
                text: 'Any statutory payment or employment-related entitlement applicable under law shall remain unaffected by this provision.',
              },
            ],
          },
          {
            id: 'nextgen-7-4',
            code: '7.4',
            title: 'Working Arrangements',
            blocks: [
              {
                type: 'paragraph',
                text: 'The prescribed working schedule, attendance expectations, leave arrangements, holidays, reporting requirements, and work location or remote-working arrangements shall be communicated through the individual Internship Agreement and applicable organizational policies.',
              },
              {
                type: 'paragraph',
                text: 'All working arrangements shall remain subject to applicable statutory requirements.',
              },
            ],
          },
          {
            id: 'nextgen-7-5',
            code: '7.5',
            title: 'Internship Completion',
            blocks: [
              {
                type: 'paragraph',
                text: 'Successful completion shall be determined by reference to the prescribed duration, participation, assigned responsibilities, assessment requirements, project deliverables, and other applicable engagement conditions.',
              },
              {
                type: 'paragraph',
                text: 'Where the candidate completes the internship requirements, Valoria Technology may issue an Internship Completion Certificate in accordance with its certification policy.',
              },
            ],
          },
        ],
      },
      {
        id: 'nextgen-8',
        number: '8',
        title: 'Full-Time Employment Conditions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Following employment conversion, the candidate shall be governed by the applicable Employment Offer, Appointment Letter, and organizational employment policies.',
          },
          { type: 'paragraph', text: 'These may include:' },
          {
            type: 'numbered',
            items: [
              'Designation and reporting responsibilities.',
              'Compensation and payroll administration.',
              'Working hours and attendance.',
              'Leave and holiday policies.',
              'Confidentiality and information security.',
              'Intellectual property ownership.',
              'Professional conduct and disciplinary procedures.',
              'Performance review and development.',
              'Probation, confirmation, and notice requirements, where applicable.',
              'Statutory employment benefits and deductions, where applicable.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The organization shall administer employment in accordance with the applicable laws and statutory obligations in force.',
          },
        ],
      },
      {
        id: 'nextgen-9',
        number: '9',
        title: 'Intellectual Property & Confidentiality',
        blocks: [
          {
            type: 'paragraph',
            text: 'All intellectual property, source code, technical documentation, software designs, project deliverables, internal systems, business information, and other work products created or contributed to by participants shall be governed by the applicable written intellectual property and confidentiality agreements.',
          },
          { type: 'paragraph', text: 'Participants shall:' },
          {
            type: 'bullets',
            items: [
              'Protect confidential organizational and project information.',
              'Avoid unauthorized disclosure of source code or internal documentation.',
              'Not distribute restricted project materials without authorization.',
              'Follow applicable security and access-control procedures.',
              'Respect third-party intellectual property and licensing requirements.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The ownership, licensing, permitted use, and assignment of intellectual property shall be addressed in the relevant individual agreements and applicable project documentation, subject to applicable law.',
          },
        ],
      },
      {
        id: 'nextgen-10',
        number: '10',
        title: 'Professional Conduct & Organizational Compliance',
        blocks: [
          {
            type: 'paragraph',
            text: 'All candidates shall maintain professional standards throughout their participation.',
          },
          { type: 'paragraph', text: 'The following conduct shall be prohibited:' },
          {
            type: 'bullets',
            items: [
              'Unauthorized disclosure of confidential information.',
              'Falsification of academic or professional credentials.',
              'Plagiarism or unauthorized use of third-party work.',
              'Unauthorized access to organizational systems.',
              'Misuse of organizational resources.',
              'Harassment, discrimination, or workplace misconduct.',
              'Deliberate disruption of assigned project activities.',
              'Misrepresentation of project contributions or performance.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Valoria Technology shall maintain appropriate procedures for addressing complaints, misconduct, and disciplinary matters in accordance with applicable law and organizational policies.',
          },
        ],
      },
      {
        id: 'nextgen-11',
        number: '11',
        title: 'Termination & Withdrawal',
        blocks: [],
        subsections: [
          {
            id: 'nextgen-11-1',
            code: '11.1',
            title: 'Candidate Withdrawal',
            blocks: [
              {
                type: 'paragraph',
                text: 'A candidate wishing to withdraw from the internship shall communicate the decision through the designated HR channel and comply with the applicable terms of the individual Internship Agreement.',
              },
            ],
          },
          {
            id: 'nextgen-11-2',
            code: '11.2',
            title: 'Organizational Termination',
            blocks: [
              {
                type: 'paragraph',
                text: 'Valoria Technology may discontinue an internship engagement for legitimate reasons, including:',
              },
              {
                type: 'bullets',
                items: [
                  'Material misconduct.',
                  'Serious confidentiality or security violations.',
                  'Fraudulent information or document submission.',
                  'Persistent failure to fulfil assigned responsibilities.',
                  'Material breach of applicable programme terms.',
                  'Other lawful grounds specified in the individual agreement.',
                ],
              },
              {
                type: 'paragraph',
                text: 'Any termination shall be handled in accordance with the applicable agreement and legal requirements.',
              },
            ],
          },
          {
            id: 'nextgen-11-3',
            code: '11.3',
            title: 'Employment Termination',
            blocks: [
              {
                type: 'paragraph',
                text: 'Once full-time employment commences, termination, resignation, notice periods, disciplinary procedures, and related matters shall be governed by the individual Employment Agreement or Appointment Letter and applicable law.',
              },
            ],
          },
        ],
      },
      {
        id: 'nextgen-12',
        number: '12',
        title: 'Legal Nature of the Programme',
        blocks: [],
        subsections: [
          {
            id: 'nextgen-12-1',
            code: '12.1',
            title: 'Programme Classification',
            blocks: [
              {
                type: 'paragraph',
                text: 'Valoria NextGen is an organization-administered internship-to-employment initiative established by Valoria Technology.',
              },
              {
                type: 'paragraph',
                text: 'The internship engagement and subsequent full-time employment relationship shall be documented separately.',
              },
              {
                type: 'paragraph',
                text: 'The legal classification of any engagement shall be determined by its actual terms, responsibilities, working arrangements, and applicable law, and not solely by the terminology used in this programme document.',
              },
            ],
          },
          {
            id: 'nextgen-12-2',
            code: '12.2',
            title: 'No Automatic Statutory Apprenticeship Status',
            blocks: [
              {
                type: 'paragraph',
                text: 'The programme shall not be represented as a statutory apprenticeship under the Apprentices Act, 1961, or as a government-sponsored apprenticeship scheme unless separately established through the applicable statutory registration, contract, and compliance requirements.',
              },
            ],
          },
          {
            id: 'nextgen-12-3',
            code: '12.3',
            title: 'Employment Rights & Statutory Compliance',
            blocks: [
              {
                type: 'paragraph',
                text: 'Nothing in this document shall be interpreted as excluding or restricting any mandatory statutory rights, benefits, protections, or obligations applicable to a participant or employee under the laws in force.',
              },
              {
                type: 'paragraph',
                text: 'Valoria Technology shall administer the programme and any resulting employment relationship in accordance with applicable labour, social security, workplace safety, anti-harassment, taxation, and other relevant legal requirements.',
              },
            ],
          },
          {
            id: 'nextgen-12-4',
            code: '12.4',
            title: 'Programme Classification Is Not an Academic Qualification',
            blocks: [
              {
                type: 'paragraph',
                text: 'The Gen 1, Gen 2, and Gen 3 classifications represent internal professional performance grades established by Valoria Technology.',
              },
              {
                type: 'paragraph',
                text: 'They do not constitute government-issued qualifications, university degrees, statutory professional licences, or independently accredited academic credentials.',
              },
            ],
          },
        ],
      },
      {
        id: 'nextgen-13',
        number: '13',
        title: 'Data Protection & Candidate Information',
        blocks: [
          {
            type: 'paragraph',
            text: 'Candidate information collected during recruitment, internship administration, assessment, and employment onboarding shall be used for legitimate organizational and administrative purposes.',
          },
          { type: 'paragraph', text: 'Such information may include:' },
          {
            type: 'bullets',
            items: [
              'Identity and contact details.',
              'Academic records and qualifications.',
              'Assessment and evaluation results.',
              'Project contribution records.',
              'Employment and payroll information, where applicable.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Valoria Technology shall handle candidate information in accordance with its applicable privacy policy, confidentiality practices, and relevant data protection laws.',
          },
        ],
      },
      {
        id: 'nextgen-14',
        number: '14',
        title: 'Programme Governance & Administration',
        blocks: [
          {
            type: 'paragraph',
            text: 'Valoria Technology shall be responsible for:',
          },
          {
            type: 'numbered',
            items: [
              'Programme administration.',
              'Candidate onboarding and documentation.',
              'Technical specialization allocation.',
              'Project allocation and monitoring.',
              'Performance assessment and evaluation.',
              'Professional grade determination.',
              'Employment conversion administration.',
              'Issuance of applicable programme and employment documentation.',
            ],
          },
          {
            type: 'paragraph',
            text: 'The organization may designate authorized representatives, technical evaluators, mentors, project supervisors, and HR personnel to administer the programme.',
          },
          {
            type: 'paragraph',
            text: 'Any material amendment to the programme framework shall be communicated through appropriate official channels.',
          },
        ],
      },
      {
        id: 'nextgen-15',
        number: '15',
        title: 'Governing Law & Dispute Resolution',
        blocks: [
          {
            type: 'paragraph',
            text: 'This programme document and the individual agreements executed under it shall be governed by the laws of India.',
          },
          {
            type: 'paragraph',
            text: 'Any dispute arising from the programme or the associated contractual relationship shall initially be addressed through good-faith communication between the concerned parties.',
          },
          {
            type: 'paragraph',
            text: 'Where resolution cannot be achieved, the parties may pursue remedies before the competent authorities, tribunals, or courts having jurisdiction in accordance with applicable law.',
          },
          {
            type: 'paragraph',
            text: 'Nothing in this clause shall restrict any statutory remedy or jurisdiction that cannot legally be excluded by agreement.',
          },
        ],
      },
      {
        id: 'nextgen-16',
        number: '16',
        title: 'Candidate Acknowledgement',
        blocks: [
          {
            type: 'paragraph',
            text: 'By accepting participation in Valoria NextGen and executing the applicable individual engagement documentation, the candidate acknowledges that:',
          },
          {
            type: 'numbered',
            items: [
              'The programme has a prescribed duration of six (6) months.',
              'The programme includes technical development, project-based engineering, and performance assessment.',
              'Full-time employment conversion is subject to the published eligibility and performance requirements.',
              'Gen 1, Gen 2, and Gen 3 represent internal professional performance classifications.',
              'The applicable annual CTC shall be determined within the salary range corresponding to the final assigned grade and stated in the written employment offer.',
              'Internship engagement conditions and full-time employment conditions shall be governed by their respective written agreements.',
              'The candidate is responsible for complying with applicable confidentiality, intellectual property, conduct, and organizational policies.',
            ],
          },
        ],
      },
      {
        id: 'nextgen-17',
        number: '17',
        title: 'Official Declaration',
        blocks: [
          {
            type: 'paragraph',
            text: "Valoria NextGen represents Valoria Technology's commitment to building a capable and performance-driven technology workforce through structured professional development, practical engineering engagement, and merit-based employment opportunities.",
          },
          {
            type: 'paragraph',
            text: 'The programme is intended to establish a transparent pathway through which emerging technology professionals can demonstrate their capabilities, earn professional recognition, and progress into full-time engineering careers.',
          },
          {
            type: 'paragraph',
            text: 'Through its Gen 1, Gen 2, and Gen 3 classification framework, Valoria Technology seeks to recognize technical excellence, professional accountability, and measurable contributions to engineering outcomes.',
          },
        ],
      },
    ],
    declaration: {
      organization: 'VALORIA TECHNOLOGY',
      tagline: 'Where Vision Becomes Technology.',
      fields: [
        { label: 'Programme', value: 'Valoria NextGen' },
        {
          label: 'Classification',
          value: 'Six-Month Internship-to-Employment Programme',
        },
        { label: 'Duration', value: 'Six (6) Months' },
        { label: 'Employment Pathway', value: 'Performance-Based Full-Time Employment' },
        { label: 'Professional Grades', value: 'Gen 1 | Gen 2 | Gen 3' },
      ],
      controlNote:
        'This document establishes the general framework and administrative conditions of Valoria NextGen. It shall be read together with the candidate’s individual Internship Agreement and, where employment conversion occurs, the separate Employment Offer and Appointment Letter. Where individual employment terms differ from this general programme framework, the signed individual agreement shall govern the specific contractual matter, subject always to applicable law.',
    },
  },
};
