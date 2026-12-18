import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "16px",
          background: "#e8f6ec",
          border: "1px solid #cce9d4",
        }}
      >
        <svg viewBox="0 0 220 220" width="54" height="54">
          {/* Left taller figure head */}
          <ellipse cx="94" cy="49" rx="18" ry="22" fill="#2d7d38" />
          {/* Right figure head */}
          <ellipse cx="136" cy="60" rx="16.5" ry="19.5" fill="#4ea854" />

          {/* Left outer curved embrace */}
          <path
            d="M108 190 C70 171, 46 140, 48 103 C49 85, 58 74, 71 69 C63 83, 64 103, 76 119 C88 135, 108 143, 128 145 C135 146, 138 153, 134 159 C129 165, 117 165, 105 162 L108 190 Z"
            fill="#4ea854"
          />

          {/* Left inner torso & upper arm */}
          <path
            d="M74 74 C88 73, 103 78, 118 85 C124 88, 131 90, 138 91 C126 98, 119 108, 116 121 C106 116, 97 110, 91 103 C84 114, 88 128, 104 137 L74 128 C68 109, 68 89, 74 74 Z"
            fill="#2d7d38"
          />

          {/* Lower-left heart base */}
          <path
            d="M105 190 C84 176, 63 155, 52 128 C68 146, 86 157, 104 162 Z"
            fill="#38893d"
          />

          {/* Right outer embrace & shoulder arc */}
          <path
            d="M114 190 L115 164 C136 161, 155 151, 171 135 C163 162, 143 180, 114 190 Z"
            fill="#76ba78"
          />

          {/* Right shoulder / arm wrap */}
          <path
            d="M153 75 C168 79, 177 92, 175 106 C173 116, 164 121, 155 118 C148 115, 146 107, 150 101 C154 96, 157 90, 153 75 Z"
            fill="#2d7d38"
          />

          {/* Right inner torso cradling leaf */}
          <path
            d="M119 116 C128 100, 144 92, 162 93 C161 113, 153 130, 138 142 C130 148, 121 152, 113 153 L115 142 C128 139, 139 131, 145 119 C136 124, 127 125, 119 116 Z"
            fill="#4ea854"
          />

          {/* Center leaf inside the heart */}
          <path
            d="M114 139 C112 114, 126 95, 153 90 C155 115, 141 135, 114 139 Z"
            fill="#57ad5a"
          />
          <path
            d="M116 136 C126 120, 136 109, 148 99"
            stroke="#ffffff"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}