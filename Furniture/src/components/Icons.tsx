import {
  HomeIcon,
  HamburgerMenuIcon,
  PaperPlaneIcon,
  ExclamationTriangleIcon,
  ArrowLeftIcon,
  LayersIcon,
  PlusIcon,
  MinusIcon,
  StarIcon,
  HeartIcon,
  HeartFilledIcon,
  DashboardIcon,
  GearIcon,
  ExitIcon,
  TrashIcon,
} from "@radix-ui/react-icons";

export type IconProps = React.HTMLAttributes<SVGElement>;

export const Icons = {
  logo: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.75}
      stroke="currentColor"
      {...props}
    >
      {/* Roof line */}
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 9.5L12 4.5l7.5 5"
      />
      {/* Modern armchair frame & cushion */}
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.5 12.5h11a1.5 1.5 0 011.5 1.5v3.5H5V14a1.5 1.5 0 011.5-1.5z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.5 12.5V10.5a1.5 1.5 0 011.5-1.5h6a1.5 1.5 0 011.5 1.5v2"
      />
      {/* Legs */}
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 17.5v2M17 17.5v2"
      />
    </svg>
  ),

  cart: (props: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 3h1.5l1.5 9h11.25l1.5-6H6.75"
      />
      <circle cx="9" cy="19" r="1.5" />
      <circle cx="18" cy="19" r="1.5" />
    </svg>
  ),

  home: HomeIcon,
  menu: HamburgerMenuIcon,
  paperPlane: PaperPlaneIcon,
  exclamation: ExclamationTriangleIcon,
  arrowLeft: ArrowLeftIcon,
  layers: LayersIcon,
  plus: PlusIcon,
  minus: MinusIcon,
  star: StarIcon,
  heart: HeartIcon,
  heartFill: HeartFilledIcon,
  dashboard: DashboardIcon,
  gear: GearIcon,
  exit: ExitIcon,
  trash: TrashIcon,
};
