const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const slides = [
  { src: asset('assets/showcase/comcash.jpg'), label: 'COMCASH' },
  { src: asset('assets/showcase/focus.jpg'), label: 'Focus' },
  { src: asset('assets/showcase/android-group.jpg'), label: 'Android' },
  { src: asset('assets/showcase/clover.jpg'), label: 'Clover' },
  { src: asset('assets/showcase/ncc.jpg'), label: 'NCC' },
] as const

export function initCarousel(root: HTMLElement): void {
  let index = 0
  const img = root.querySelector<HTMLImageElement>('[data-carousel-img]')
  const caption = root.querySelector<HTMLElement>('[data-carousel-caption]')
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]')
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]')
  if (!img || !caption || !prev || !next) return

  const show = (i: number) => {
    index = (i + slides.length) % slides.length
    const s = slides[index]
    img.src = s.src
    img.alt = `${s.label} product photo`
    caption.textContent = s.label
  }

  prev.addEventListener('click', () => show(index - 1))
  next.addEventListener('click', () => show(index + 1))

  show(0)
}
