import React from "react";

interface IconProps {
  className?: string;
  size?: number | string;
}

export function PathelyIcon({ className, size = 48 }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      fill="none"
    >
      {/* 1. Compass Star Outer Facets */}
      
      {/* Top Point */}
      <polygon points="100,27 88,45 100,53" fill="#3CA9E2" />
      <polygon points="100,27 100,53 112,45" fill="#1E5395" />
      
      {/* Top-Right Point */}
      <polygon points="134,41 112,45 116,59" fill="#2875B7" />
      <polygon points="134,41 116,59 130,63" fill="#1E5395" />
      
      {/* Right Point */}
      <polygon points="148,75 130,63 122,75" fill="#3CA9E2" />
      <polygon points="148,75 122,75 130,87" fill="#1E5395" />
      
      {/* Bottom-Right Point */}
      <polygon points="134,109 130,87 116,91" fill="#2875B7" />
      <polygon points="134,109 116,91 112,105" fill="#1E5395" />
      
      {/* Bottom Point */}
      <polygon points="100,123 112,105 100,97" fill="#1E5395" />
      <polygon points="100,123 100,97 88,105" fill="#3CA9E2" />
      
      {/* Bottom-Left Point */}
      <polygon points="66,109 88,105 84,91" fill="#1E5395" />
      <polygon points="66,109 84,91 70,87" fill="#2875B7" />
      
      {/* Left Point */}
      <polygon points="52,75 70,87 78,75" fill="#1E5395" />
      <polygon points="52,75 78,75 70,63" fill="#3CA9E2" />
      
      {/* Top-Left Point */}
      <polygon points="66,41 70,63 84,59" fill="#1E5395" />
      <polygon points="66,41 84,59 88,45" fill="#2875B7" />

      {/* 2. White Octagon Hollow Center Mask */}
      <polygon points="100,53 116,59 122,75 116,91 100,97 84,91 78,75 84,59" fill="#FFFFFF" />

      {/* 3. Sweeping Roadways of the Pathway */}
      {/* Left Cyan Roadway with Arrow Head */}
      <path 
        d="M 83 162 C 83 135, 87 110, 102 85 L 98 84 L 115 69 L 112 87 L 107 83 C 97 110, 99 135, 101 162 Z" 
        fill="#3CA9E2" 
      />

      {/* Right Navy Roadway */}
      <path 
        d="M 108 162 C 108 135, 111 115, 121 95 C 122 112, 123 138, 128 162 Z" 
        fill="#1E5395" 
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  iconSize?: number;
  textSize?: string; // e.g. text-2xl
  hideText?: boolean;
  vertical?: boolean;
}

export function PathelyLogo({ className, iconSize = 40, textSize = "text-2xl", hideText = false, vertical = false }: LogoProps) {
  return (
    <div className={vertical ? `flex flex-col items-center text-center gap-3 ${className || ""}` : `flex items-center gap-3 ${className || ""}`}>
      <PathelyIcon size={iconSize} className="shrink-0" />
      {!hideText && (
        <span className={`font-display font-semibold tracking-tight text-[#1E5395] ${textSize}`}>
          Pathely
        </span>
      )}
    </div>
  );
}
