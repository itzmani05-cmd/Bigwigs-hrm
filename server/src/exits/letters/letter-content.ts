export type LetterType = 'RELIEVING' | 'EXPERIENCE';

export interface LetterData {
  company: string;
  employeeName: string;
  employeeCode: string;
  designation: string | null;
  department: string | null;
  joiningDate: Date;
  lastWorkingDay: Date;
  /** When the resignation was submitted; only used for resignations. */
  submittedAt: Date;
  exitType: 'RESIGNATION' | 'TERMINATION' | 'RETIREMENT' | 'END_OF_CONTRACT';
  /** The full and final settlement has been approved or paid. */
  settlementCleared: boolean;
}

export interface LetterContent {
  title: string;
  /** Who the letter is addressed to, e.g. "Dear Asha Rao," or "To whom it may concern". */
  salutation: string;
  subject: string;
  paragraphs: string[];
}

export const displayDate = (value: Date) =>
  value.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

const role = (data: LetterData) =>
  [
    data.designation && `as ${data.designation}`,
    data.department && `in the ${data.department} department`,
  ]
    .filter(Boolean)
    .join(' ');

const tenure = (data: LetterData) =>
  `from ${displayDate(data.joiningDate)} to ${displayDate(data.lastWorkingDay)}`;

export const buildLetter = (
  type: LetterType,
  data: LetterData,
): LetterContent => {
  if (type === 'EXPERIENCE') {
    return {
      title: 'Experience Certificate',
      salutation: 'To whom it may concern,',
      subject: `Experience certificate for ${data.employeeName}`,
      paragraphs: [
        `This is to certify that ${data.employeeName} (Employee ID ${data.employeeCode}) was employed with ${data.company}${role(data) ? ` ${role(data)}` : ''} ${tenure(data)}.`,
        `During this period, ${data.employeeName} carried out the responsibilities of the position. We wish them every success in their future endeavours.`,
      ],
    };
  }

  const reason = {
    RESIGNATION: `Further to your resignation submitted on ${displayDate(data.submittedAt)}, which has been accepted, `,
    TERMINATION: 'Following the termination of your employment, ',
    RETIREMENT: 'On your retirement from service, ',
    END_OF_CONTRACT: 'On the completion of your contract, ',
  }[data.exitType];

  const paragraphs = [
    `${reason}you are relieved from your duties as ${data.designation ?? 'an employee'} at ${data.company} at the close of business on ${displayDate(data.lastWorkingDay)}.`,
    `Your employment with us ran ${tenure(data)}.`,
  ];
  if (data.settlementCleared) {
    paragraphs.push(
      'Your full and final settlement has been processed, and you have no outstanding dues to the company, nor does the company have any to you beyond it.',
    );
  }
  paragraphs.push(
    `We thank you for your contribution and wish you all the best.`,
  );

  return {
    title: 'Relieving Letter',
    salutation: `Dear ${data.employeeName},`,
    subject: 'Relieving from employment',
    paragraphs,
  };
};
