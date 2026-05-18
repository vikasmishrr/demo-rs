function asset(name) {
  return `/videos/${encodeURIComponent(name)}`
}

export const PEELO_VIDEO_SRC = asset('rakhi.mp4')

export const sceneVideoConfigs = [
  {
    id: 1,
    videoSrc: PEELO_VIDEO_SRC,
    label: 'Peelo Peelo Aur Jee Lo Jee Lo',
    experienceLabel: 'Rakhi',
  },
]
