import type { ProcessStep } from '../types';

export const INSTALLATION_PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Free Consultation',
    description:
      'Share your electricity bill and property details. Our solar advisor recommends an optimal system size and walks you through estimated savings.',
    iconName: 'MessageSquareText',
  },
  {
    stepNumber: 2,
    title: 'Site Inspection',
    description:
      'An engineer evaluates roof strength, shadow patterns, electrical panel capacity, and orientation to ensure accurate system engineering.',
    iconName: 'Compass',
  },
  {
    stepNumber: 3,
    title: 'System Design and Installation',
    description:
      'We finalize your custom layout, secure necessary approvals, and install corrosion-resistant mounting structures, panels, and safety gear.',
    iconName: 'HardHat',
  },
  {
    stepNumber: 4,
    title: 'Activation and After-Sales Support',
    description:
      'Following net-meter commissioning and safety checks, your system goes live with ongoing monitoring guidance and dependable service support.',
    iconName: 'Activity',
  },
];
