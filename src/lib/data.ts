export type Client = {
  id: string;
  name: string;
  email: string;
  company: string;
  avatarUrl: string;
  onboardingStage: {
    formCompleted: boolean;
    contractSigned: boolean;
    paymentStatus: 'Paid' | 'Pending' | 'Unpaid';
  };
  projectStatus: 'Launched' | 'In Progress' | 'On Hold' | 'Needs Attention';
};

export const clients: Client[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@innovatech.com',
    company: 'InnovaTech Solutions',
    avatarUrl: 'https://picsum.photos/seed/1/40/40',
    onboardingStage: {
      formCompleted: true,
      contractSigned: true,
      paymentStatus: 'Paid',
    },
    projectStatus: 'In Progress',
  },
  {
    id: '2',
    name: 'Bob Williams',
    email: 'bob@quantumdynamics.io',
    company: 'Quantum Dynamics',
    avatarUrl: 'https://picsum.photos/seed/2/40/40',
    onboardingStage: {
      formCompleted: true,
      contractSigned: true,
      paymentStatus: 'Paid',
    },
    projectStatus: 'Launched',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie@apexdesigns.net',
    company: 'Apex Designs',
    avatarUrl: 'https://picsum.photos/seed/3/40/40',
    onboardingStage: {
      formCompleted: true,
      contractSigned: false,
      paymentStatus: 'Pending',
    },
    projectStatus: 'Needs Attention',
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana@auroracreative.co',
    company: 'Aurora Creative',
    avatarUrl: 'https://picsum.photos/seed/4/40/40',
    onboardingStage: {
      formCompleted: true,
      contractSigned: true,
      paymentStatus: 'Unpaid',
    },
    projectStatus: 'On Hold',
  },
  {
    id: '5',
    name: 'Ethan Hunt',
    email: 'ethan@summitdigital.org',
    company: 'Summit Digital',
    avatarUrl: 'https://picsum.photos/seed/5/40/40',
    onboardingStage: {
      formCompleted: false,
      contractSigned: false,
      paymentStatus: 'Unpaid',
    },
    projectStatus: 'Needs Attention',
  },
    {
    id: '6',
    name: 'Fiona Glenanne',
    email: 'fiona@horizonui.dev',
    company: 'Horizon UI',
    avatarUrl: 'https://picsum.photos/seed/6/40/40',
    onboardingStage: {
      formCompleted: true,
      contractSigned: true,
      paymentStatus: 'Paid',
    },
    projectStatus: 'In Progress',
  },
  {
    id: '7',
    name: 'George Costanza',
    email: 'george@vandelay.com',
    company: 'Vandelay Industries',
    avatarUrl: 'https://picsum.photos/seed/7/40/40',
    onboardingStage: {
      formCompleted: true,
      contractSigned: true,
      paymentStatus: 'Pending',
    },
    projectStatus: 'In Progress',
  },
];
