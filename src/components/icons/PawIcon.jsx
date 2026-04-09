export default function PawIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top left toe */}
      <ellipse cx="28" cy="18" rx="10" ry="13" />
      {/* Top right toe */}
      <ellipse cx="52" cy="13" rx="10" ry="13" />
      {/* Right toe */}
      <ellipse cx="74" cy="26" rx="10" ry="13" />
      {/* Far left */}
      <ellipse cx="10" cy="40" rx="9" ry="12" />
      {/* Main pad */}
      <ellipse cx="50" cy="68" rx="30" ry="26" />
    </svg>
  )
}
