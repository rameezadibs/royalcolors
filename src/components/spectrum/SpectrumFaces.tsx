"use client";

import React, { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";

interface FaceDioramaProps {
  index: number;
  accent: string;
}

const BRAND_SWATCHES = [
  "#F5D83D",
  "#F39A24",
  "#E52B38",
  "#38A64A",
  "#2857B8",
  "#36BCE0",
  "#121212",
];

export const FaceDiorama: React.FC<FaceDioramaProps> = ({ index, accent }) => {
  const glassMaterialProps = useMemo(
    () => ({
      color: "#E4F1F6",
      roughness: 0.34,
      metalness: 0.08,
      transparent: true,
      opacity: 0.74,
    }),
    []
  );

  switch (index) {
    case 0:
      // Face 01 — Designing Services: Fanned Pantone swatch deck + raised sculptural emblem + drafting scale
      return (
        <group position={[0, -0.08, 0.03]}>
          <RoundedBox args={[0.68, 0.032, 0.14]} radius={0.008} smoothness={3} position={[0, -0.44, 0.05]} castShadow receiveShadow>
            <meshStandardMaterial color="#18181B" roughness={0.38} metalness={0.28} />
          </RoundedBox>

          {/* Fanned 3D colour swatch deck */}
          <group position={[-0.14, -0.1, 0.06]}>
            {BRAND_SWATCHES.map((col, i) => {
              const angle = (i - 3) * 0.11;
              return (
                <group key={col} position={[0, -0.14, i * 0.008]} rotation={[0, 0, -angle]}>
                  <RoundedBox args={[0.14, 0.42, 0.012]} radius={0.004} smoothness={2} position={[0, 0.18, 0]} castShadow receiveShadow>
                    <meshStandardMaterial color="#FAFAF8" roughness={0.5} />
                  </RoundedBox>
                  <mesh position={[0, 0.24, 0.007]}>
                    <boxGeometry args={[0.115, 0.24, 0.004]} />
                    <meshStandardMaterial color={col} roughness={0.32} />
                  </mesh>
                </group>
              );
            })}
          </group>

          {/* Raised architectural monogram sculptural disk */}
          <group position={[0.19, 0.14, 0.045]}>
            <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.14, 0.14, 0.035, 36]} />
              <meshStandardMaterial color="#18181B" roughness={0.32} metalness={0.4} />
            </mesh>
            <mesh position={[0, 0, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.088, 0.012, 16, 36]} />
              <meshStandardMaterial color={accent} roughness={0.25} metalness={0.45} />
            </mesh>
            <RoundedBox args={[0.062, 0.062, 0.016]} radius={0.006} smoothness={2} position={[0, 0, 0.024]}>
              <meshStandardMaterial color="#FAFAF8" roughness={0.25} />
            </RoundedBox>
          </group>

          {/* Brushed metallic drafting scale bar */}
          <RoundedBox args={[0.26, 0.044, 0.018]} radius={0.004} smoothness={2} position={[0.17, -0.34, 0.065]} rotation={[0, 0, 0.08]} castShadow>
            <meshStandardMaterial color="#D4D4D8" roughness={0.24} metalness={0.82} />
          </RoundedBox>
        </group>
      );

    case 1:
      // Face 02 — Printing Services: Stacked business cards, angled tri-fold brochure & letterhead
      return (
        <group position={[0, -0.1, 0.03]}>
          <RoundedBox args={[0.7, 0.032, 0.15]} radius={0.008} smoothness={3} position={[0, -0.44, 0.055]} castShadow receiveShadow>
            <meshStandardMaterial color="#18181B" roughness={0.4} metalness={0.25} />
          </RoundedBox>

          {/* Upright letterhead specimen */}
          <group position={[-0.14, 0.02, 0.035]} rotation={[-0.08, 0.12, 0]}>
            <RoundedBox args={[0.34, 0.48, 0.014]} radius={0.004} smoothness={2} castShadow receiveShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.68} />
            </RoundedBox>
            <mesh position={[0, 0.17, 0.008]}>
              <boxGeometry args={[0.28, 0.048, 0.004]} />
              <meshStandardMaterial color="#18181B" roughness={0.38} />
            </mesh>
            <mesh position={[-0.06, 0.11, 0.008]}>
              <boxGeometry args={[0.16, 0.015, 0.004]} />
              <meshStandardMaterial color={accent} roughness={0.32} />
            </mesh>
          </group>

          {/* Folded 3D brochure wing */}
          <group position={[0.18, -0.08, 0.06]} rotation={[0, -0.25, 0]}>
            <RoundedBox args={[0.12, 0.38, 0.01]} radius={0.003} smoothness={2} position={[-0.055, 0, 0]} rotation={[0, 0.35, 0]} castShadow>
              <meshStandardMaterial color="#1E2028" roughness={0.42} />
            </RoundedBox>
            <RoundedBox args={[0.12, 0.38, 0.01]} radius={0.003} smoothness={2} position={[0.055, 0, 0.018]} rotation={[0, -0.35, 0]} castShadow>
              <meshStandardMaterial color={accent} roughness={0.35} />
            </RoundedBox>
          </group>

          {/* Fanned stack of 3D business cards */}
          <group position={[-0.12, -0.36, 0.085]}>
            {[0, 1, 2, 3].map((idx) => (
              <RoundedBox
                key={idx}
                args={[0.2, 0.115, 0.008]}
                radius={0.003}
                smoothness={2}
                position={[idx * 0.028, idx * 0.014, idx * 0.01]}
                rotation={[-0.35, idx * 0.08, idx * 0.04]}
                castShadow
              >
                <meshStandardMaterial
                  color={idx === 3 ? "#18181B" : idx === 2 ? accent : "#FAFAF8"}
                  roughness={0.4}
                />
              </RoundedBox>
            ))}
          </group>
        </group>
      );

    case 2:
      // Face 03 — Corporate Gift Items: Ceramic mug, insulated flask, hardcover notebook & pen
      return (
        <group position={[0, -0.1, 0.03]}>
          <RoundedBox args={[0.7, 0.032, 0.16]} radius={0.008} smoothness={3} position={[0, -0.44, 0.06]} castShadow receiveShadow>
            <meshStandardMaterial color="#27272A" roughness={0.38} metalness={0.32} />
          </RoundedBox>

          {/* Hardcover A5 Notebook with accent strap */}
          <group position={[-0.17, -0.15, 0.05]} rotation={[-0.12, 0.18, 0]}>
            <RoundedBox args={[0.24, 0.36, 0.038]} radius={0.008} smoothness={3} castShadow receiveShadow>
              <meshStandardMaterial color="#18181B" roughness={0.54} />
            </RoundedBox>
            <mesh position={[0.004, 0, 0]}>
              <boxGeometry args={[0.228, 0.345, 0.028]} />
              <meshStandardMaterial color="#F2EFE7" roughness={0.8} />
            </mesh>
            <mesh position={[0.075, 0, 0.001]}>
              <boxGeometry args={[0.016, 0.365, 0.041]} />
              <meshStandardMaterial color={accent} roughness={0.32} />
            </mesh>
          </group>

          {/* Matte Ceramic Mug with handle */}
          <group position={[0.06, -0.30, 0.085]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.08, 0.074, 0.22, 32]} />
              <meshStandardMaterial color="#FAFAF8" roughness={0.26} />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.082, 0.082, 0.045, 32, 1, true]} />
              <meshStandardMaterial color={accent} roughness={0.32} />
            </mesh>
            <mesh position={[0.08, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <torusGeometry args={[0.052, 0.012, 12, 24, Math.PI]} />
              <meshStandardMaterial color="#FAFAF8" roughness={0.26} />
            </mesh>
          </group>

          {/* Insulated Steel Flask */}
          <group position={[0.23, -0.21, 0.07]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.056, 0.058, 0.40, 32]} />
              <meshStandardMaterial color="#1C1C20" roughness={0.25} metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.044, 0.048, 0.05, 28]} />
              <meshStandardMaterial color="#D4D4D8" roughness={0.2} metalness={0.86} />
            </mesh>
            <mesh position={[0, 0.14, 0]}>
              <cylinderGeometry args={[0.057, 0.057, 0.03, 32]} />
              <meshStandardMaterial color={accent} roughness={0.32} />
            </mesh>
          </group>

          {/* Executive Metal Pen */}
          <mesh position={[-0.02, -0.405, 0.125]} rotation={[0, 0.25, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.009, 0.009, 0.24, 18]} />
            <meshStandardMaterial color="#D4D4D8" roughness={0.2} metalness={0.88} />
          </mesh>
        </group>
      );

    case 3:
      // Face 04 — Premium Packaging: Luxury magnetic rigid box + boutique carrier bag
      return (
        <group position={[0, -0.1, 0.03]}>
          <RoundedBox args={[0.7, 0.032, 0.16]} radius={0.008} smoothness={3} position={[0, -0.44, 0.06]} castShadow receiveShadow>
            <meshStandardMaterial color="#18181B" roughness={0.4} metalness={0.26} />
          </RoundedBox>

          {/* Luxury Magnetic Rigid Box */}
          <group position={[-0.14, -0.24, 0.075]} rotation={[0.04, 0.28, 0]}>
            <RoundedBox args={[0.3, 0.22, 0.14]} radius={0.008} smoothness={3} castShadow receiveShadow>
              <meshStandardMaterial color="#1D3363" roughness={0.48} />
            </RoundedBox>
            <mesh position={[0, 0.095, 0]}>
              <boxGeometry args={[0.292, 0.032, 0.134]} />
              <meshStandardMaterial color={accent} roughness={0.28} metalness={0.32} />
            </mesh>
            <RoundedBox args={[0.312, 0.055, 0.15]} radius={0.008} smoothness={3} position={[0, 0.145, -0.008]} rotation={[-0.14, 0, 0]} castShadow>
              <meshStandardMaterial color="#141418" roughness={0.36} metalness={0.22} />
            </RoundedBox>
          </group>

          {/* Boutique Paper Carrier Bag */}
          <group position={[0.19, -0.16, 0.065]} rotation={[0, -0.22, 0]}>
            <RoundedBox args={[0.22, 0.44, 0.1]} radius={0.006} smoothness={2} castShadow receiveShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.58} />
            </RoundedBox>
            <mesh position={[0, -0.04, 0]}>
              <boxGeometry args={[0.224, 0.12, 0.104]} />
              <meshStandardMaterial color={accent} roughness={0.38} />
            </mesh>
            <mesh position={[0, 0.23, 0.025]}>
              <torusGeometry args={[0.042, 0.006, 10, 24, Math.PI]} />
              <meshStandardMaterial color="#18181B" roughness={0.48} />
            </mesh>
            <mesh position={[0, 0.23, -0.025]}>
              <torusGeometry args={[0.042, 0.006, 10, 24, Math.PI]} />
              <meshStandardMaterial color="#18181B" roughness={0.48} />
            </mesh>
          </group>
        </group>
      );

    case 4:
      // Face 05 — Signage Manufacturing: 3D dimensional channel letters + reception pylon
      return (
        <group position={[0, -0.06, 0.03]}>
          <RoundedBox args={[0.66, 0.56, 0.022]} radius={0.01} smoothness={3} position={[0, 0.02, 0.018]} castShadow receiveShadow>
            <meshStandardMaterial color="#25262B" roughness={0.3} metalness={0.72} />
          </RoundedBox>

          {/* Dimensional 3D "R" & "C" architectural blocks */}
          <group position={[-0.13, 0.06, 0.062]}>
            <RoundedBox args={[0.05, 0.24, 0.048]} radius={0.006} smoothness={2} position={[-0.06, 0, 0]} castShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.22} metalness={0.22} />
            </RoundedBox>
            <RoundedBox args={[0.11, 0.11, 0.048]} radius={0.006} smoothness={2} position={[0.015, 0.065, 0]} castShadow>
              <meshStandardMaterial color={accent} roughness={0.26} metalness={0.32} />
            </RoundedBox>
            <RoundedBox args={[0.046, 0.14, 0.048]} radius={0.006} smoothness={2} position={[0.025, -0.06, 0]} rotation={[0, 0, 0.45]} castShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.22} metalness={0.22} />
            </RoundedBox>
          </group>

          <group position={[0.15, 0.06, 0.062]}>
            <RoundedBox args={[0.16, 0.048, 0.048]} radius={0.006} smoothness={2} position={[0, 0.095, 0]} castShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.22} metalness={0.22} />
            </RoundedBox>
            <RoundedBox args={[0.048, 0.22, 0.048]} radius={0.006} smoothness={2} position={[-0.056, 0, 0]} castShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.22} metalness={0.22} />
            </RoundedBox>
            <RoundedBox args={[0.16, 0.048, 0.048]} radius={0.006} smoothness={2} position={[0, -0.095, 0]} castShadow>
              <meshStandardMaterial color={accent} roughness={0.26} metalness={0.32} />
            </RoundedBox>
          </group>

          {/* Freestanding wayfinding pylon & backlit plaque */}
          <group position={[0, -0.34, 0.065]}>
            <RoundedBox args={[0.56, 0.025, 0.12]} radius={0.006} smoothness={2} position={[0, -0.1, 0]} castShadow receiveShadow>
              <meshStandardMaterial color="#18181B" roughness={0.38} metalness={0.32} />
            </RoundedBox>
            <RoundedBox args={[0.12, 0.22, 0.036]} radius={0.006} smoothness={2} position={[-0.16, 0.02, 0]} castShadow>
              <meshStandardMaterial color="#202024" roughness={0.32} metalness={0.55} />
            </RoundedBox>
            <mesh position={[-0.16, 0.08, 0.02]}>
              <boxGeometry args={[0.08, 0.024, 0.008]} />
              <meshStandardMaterial color={accent} roughness={0.28} />
            </mesh>
            <RoundedBox args={[0.24, 0.16, 0.024]} radius={0.006} smoothness={2} position={[0.12, 0.01, 0]} castShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.18} />
            </RoundedBox>
            <mesh position={[0.12, 0.01, 0.016]}>
              <boxGeometry args={[0.16, 0.03, 0.01]} />
              <meshStandardMaterial color="#18181B" roughness={0.35} />
            </mesh>
          </group>
        </group>
      );

    case 5:
      // Face 06 — Exhibition Stands & Mall Kiosks
      return (
        <group position={[0, -0.12, 0.04]}>
          <RoundedBox args={[0.68, 0.04, 0.22]} radius={0.008} smoothness={2} position={[0, -0.36, 0.06]} castShadow receiveShadow>
            <meshStandardMaterial color="#27272A" roughness={0.46} />
          </RoundedBox>
          <RoundedBox args={[0.64, 0.64, 0.03]} radius={0.006} smoothness={2} position={[0, -0.02, -0.02]} castShadow receiveShadow>
            <meshStandardMaterial color="#FAFAF8" roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.07, 0.18]} radius={0.008} smoothness={2} position={[0, 0.29, 0.05]} castShadow>
            <meshStandardMaterial color="#18181B" roughness={0.38} metalness={0.28} />
          </RoundedBox>
          <mesh position={[0, 0.29, 0.143]}>
            <boxGeometry args={[0.56, 0.024, 0.008]} />
            <meshStandardMaterial color={accent} roughness={0.28} />
          </mesh>
          <mesh position={[-0.29, -0.02, 0.11]} castShadow>
            <boxGeometry args={[0.035, 0.62, 0.035]} />
            <meshStandardMaterial color="#18181B" roughness={0.38} metalness={0.35} />
          </mesh>
          <mesh position={[0.29, -0.02, 0.11]} castShadow>
            <boxGeometry args={[0.035, 0.62, 0.035]} />
            <meshStandardMaterial color="#18181B" roughness={0.38} metalness={0.35} />
          </mesh>
          <RoundedBox args={[0.28, 0.2, 0.09]} radius={0.008} smoothness={2} position={[-0.08, -0.24, 0.09]} castShadow receiveShadow>
            <meshStandardMaterial color="#FAFAF8" roughness={0.38} />
          </RoundedBox>
          <RoundedBox args={[0.3, 0.024, 0.11]} radius={0.006} smoothness={2} position={[-0.08, -0.14, 0.09]} castShadow>
            <meshStandardMaterial color={accent} roughness={0.32} />
          </RoundedBox>
          <mesh position={[0.18, -0.25, 0.08]} castShadow>
            <cylinderGeometry args={[0.055, 0.055, 0.18, 28]} />
            <meshStandardMaterial color="#18181B" roughness={0.35} />
          </mesh>
          <RoundedBox args={[0.055, 0.055, 0.055]} radius={0.006} smoothness={2} position={[0.18, -0.13, 0.08]} castShadow>
            <meshStandardMaterial color={accent} roughness={0.28} />
          </RoundedBox>
        </group>
      );

    case 6:
      // Face 07 — Glass Frosting
      return (
        <group position={[0, -0.06, 0.03]}>
          <RoundedBox args={[0.66, 0.036, 0.09]} radius={0.006} smoothness={2} position={[0, 0.34, 0.055]} castShadow>
            <meshStandardMaterial color="#3F3F46" roughness={0.28} metalness={0.78} />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.04, 0.11]} radius={0.006} smoothness={2} position={[0, -0.44, 0.055]} castShadow>
            <meshStandardMaterial color="#3F3F46" roughness={0.28} metalness={0.78} />
          </RoundedBox>

          <mesh position={[-0.14, -0.05, 0.015]}>
            <boxGeometry args={[0.08, 0.72, 0.012]} />
            <meshStandardMaterial color={accent} roughness={0.4} />
          </mesh>
          <mesh position={[0.15, -0.05, 0.015]}>
            <boxGeometry args={[0.16, 0.72, 0.012]} />
            <meshStandardMaterial color="#18181B" roughness={0.45} />
          </mesh>

          {[-0.21, 0, 0.21].map((px, idx) => (
            <group key={px} position={[px, -0.05, 0.058]}>
              <RoundedBox args={[0.185, 0.72, 0.014]} radius={0.003} smoothness={2} castShadow>
                <meshPhysicalMaterial {...glassMaterialProps} />
              </RoundedBox>
              <mesh position={[0, idx === 1 ? 0.04 : -0.04, 0.009]}>
                <boxGeometry args={[0.184, 0.28, 0.003]} />
                <meshStandardMaterial color="#F4F8FA" roughness={0.78} transparent opacity={0.86} />
              </mesh>
              <mesh position={[0, -0.22, 0.009]}>
                <boxGeometry args={[0.184, 0.035, 0.003]} />
                <meshStandardMaterial color={accent} roughness={0.45} />
              </mesh>
            </group>
          ))}
        </group>
      );

    default:
      // Face 08 — Office & Vehicle Branding
      return (
        <group position={[0, -0.1, 0.03]}>
          <RoundedBox args={[0.7, 0.035, 0.2]} radius={0.008} smoothness={2} position={[0, -0.44, 0.075]} castShadow receiveShadow>
            <meshStandardMaterial color="#1E1E22" roughness={0.5} />
          </RoundedBox>

          {/* Branded commercial fleet van */}
          <group position={[0, -0.30, 0.09]} rotation={[0, 0.24, 0]}>
            <RoundedBox args={[0.38, 0.2, 0.16]} radius={0.016} smoothness={3} position={[-0.04, 0.06, 0]} castShadow receiveShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.22} metalness={0.14} />
            </RoundedBox>
            <RoundedBox args={[0.12, 0.14, 0.156]} radius={0.016} smoothness={3} position={[0.2, 0.03, 0]} castShadow>
              <meshStandardMaterial color="#FAFAF8" roughness={0.22} metalness={0.14} />
            </RoundedBox>
            <mesh position={[0.235, 0.065, 0]} rotation={[0, 0, -0.25]}>
              <boxGeometry args={[0.06, 0.07, 0.142]} />
              <meshStandardMaterial color="#18181B" roughness={0.12} metalness={0.65} />
            </mesh>
            <mesh position={[-0.04, 0.055, 0.082]}>
              <boxGeometry args={[0.34, 0.062, 0.004]} />
              <meshStandardMaterial color={accent} roughness={0.28} />
            </mesh>
            <mesh position={[-0.12, 0.055, 0.083]}>
              <boxGeometry args={[0.12, 0.062, 0.005]} />
              <meshStandardMaterial color="#18181B" roughness={0.32} />
            </mesh>
            {[
              [-0.15, -0.055, 0.072],
              [0.16, -0.055, 0.072],
              [-0.15, -0.055, -0.072],
              [0.16, -0.055, -0.072],
            ].map(([wx, wy, wz], idx) => (
              <mesh key={idx} position={[wx, wy, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.036, 0.036, 0.025, 22]} />
                <meshStandardMaterial color="#18181B" roughness={0.55} />
              </mesh>
            ))}
          </group>

          {/* Upper office feature wall plaque */}
          <group position={[0, 0.14, 0.028]}>
            <RoundedBox args={[0.56, 0.24, 0.02]} radius={0.008} smoothness={2} castShadow>
              <meshStandardMaterial color="#18181B" roughness={0.38} />
            </RoundedBox>
            <RoundedBox args={[0.14, 0.16, 0.01]} radius={0.004} smoothness={2} position={[-0.16, 0, 0.014]}>
              <meshStandardMaterial color={accent} roughness={0.32} />
            </RoundedBox>
            <mesh position={[0.08, 0.03, 0.014]}>
              <boxGeometry args={[0.24, 0.025, 0.008]} />
              <meshStandardMaterial color="#FAFAF8" roughness={0.35} />
            </mesh>
            <mesh position={[0.05, -0.03, 0.014]}>
              <boxGeometry args={[0.18, 0.018, 0.008]} />
              <meshStandardMaterial color="#A1A1AA" roughness={0.38} />
            </mesh>
          </group>
        </group>
      );
  }
};
