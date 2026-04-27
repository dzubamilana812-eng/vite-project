import './style.css'
import { gsap } from 'gsap'

let btn = document.getElementById('btn')
let card = document.querySelector('.card')

btn.onclick = function () {
  gsap.to(card, {
    y: -40,
    duration: 1
  })
}