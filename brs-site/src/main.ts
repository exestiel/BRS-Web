import './style.css'
import { initNav } from './nav'
import { initCarousel } from './carousel'

initNav()

const carousel = document.getElementById('product-carousel')
if (carousel) initCarousel(carousel)
