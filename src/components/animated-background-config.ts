export type Section = "hero" | "about" | "skills" | "experience" | "projects" | "contact";

export const STATES = {
  hero: {
    desktop: {
      scale: { x: 0.35, y: 0.35, z: 0.35 },
      position: { x: 280, y: -130, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0.45, y: 0.45, z: 0.45 },
      position: { x: 0, y: -150, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  about: {
    desktop: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  experience: {
    desktop: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  skills: {
    desktop: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  projects: {
    desktop: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: -40, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: 150, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
  contact: {
    desktop: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 350, y: -250, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
    mobile: {
      scale: { x: 0, y: 0, z: 0 },
      position: { x: 0, y: 150, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
    },
  },
};

export const getKeyboardState = ({
  section,
  isMobile,
}: {
  section: Section;
  isMobile: boolean;
}) => {
  const baseTransform = STATES[section][isMobile ? "mobile" : "desktop"];

  const getScaleOffset = () => {
    if (typeof window === "undefined") return 1; // Default scale for SSR

    const width = window.innerWidth;
    // Reference widths for "ideal" size
    // Using 1024 for desktop to maintain backward compatibility with previous look
    const DESKTOP_REF_WIDTH = 1280;
    const MOBILE_REF_WIDTH = 390;

    const targetScale = isMobile
      ? width / MOBILE_REF_WIDTH
      : width / DESKTOP_REF_WIDTH;

    // Clamp values to prevent extremes
    const minScale = isMobile ? 0.5 : 0.5;
    const maxScale = isMobile ? 0.6 : 1.15;

    return Math.min(Math.max(targetScale, minScale), maxScale);
  };

  const scaleOffset = getScaleOffset();

  return {
    ...baseTransform,
    scale: {
      x: Math.abs(baseTransform.scale.x * scaleOffset),
      y: Math.abs(baseTransform.scale.y * scaleOffset),
      z: Math.abs(baseTransform.scale.z * scaleOffset),
    },
  };
};
