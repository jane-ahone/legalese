interface IconProps {
  width?: number;
  height?: number;
  className?: string;
  onClick?: () => void;
}

const ChevronRight = ({
  width = 24,
  height = 24,
  className,
  onClick,
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      onClick={onClick}
      className={className}
    >
      <path
        d="M9 18L15 12L9 6"
        stroke="#757575"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const ChevronLeft = ({
  width = 24,
  height = 24,
  className,
  onClick,
}: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      onClick={onClick}
      className={className}
    >
      <path
        d="M15 18L9 12L15 6"
        stroke="#757575"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const ExternalLink = ({ className, width, height }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 22"
      fill="none"
      className={className}
    >
      <path
        d="M18 11.8402V17.2657C18 17.7453 17.7893 18.2053 17.4142 18.5445C17.0391 18.8837 16.5304 19.0742 16 19.0742H5C4.46957 19.0742 3.96086 18.8837 3.58579 18.5445C3.21071 18.2053 3 17.7453 3 17.2657V7.31888C3 6.83924 3.21071 6.37923 3.58579 6.04007C3.96086 5.70091 4.46957 5.51037 5 5.51037H11M15 2.79761H21M21 2.79761V8.22314M21 2.79761L10 12.7444"
        stroke="#1E1E1E"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
const Menu = ({ width = 32, height = 32, className }: IconProps) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 32 32"
      fill="none"
    >
      <path
        d="M4 16H28M4 8H28M4 24H28"
        stroke="#F3F3F3"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
const ChevronDown = ({ width = 26, height = 24, className }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 26 24"
      fill="none"
      className={className}
    >
      <path
        d="M6.75 9L13.0227 15L19.2955 9"
        stroke="#F3F3F3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
const X = ({ width = 31, height = 31 }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 31 31"
      fill="none"
    >
      <path
        d="M23.1206 8.00917L8.08709 22.9723M8.10547 7.99072L23.1022 22.9907"
        stroke="#1E1E1E"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export { ExternalLink, Menu, ChevronDown, ChevronRight, X, ChevronLeft };
