
/* ---------------------------------- */
/* IMPORTATIONS                       */
/* ---------------------------------- */

import gsap from 'gsap'

import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { TextPlugin } from 'gsap/TextPlugin'

gsap.registerPlugin(ScrollTrigger, TextPlugin)


/* ---------------------------------- */
/* FONCTION DES ANIMATIONS            */
/* ---------------------------------- */

export function gsapAnimations() {


  /* ---------------------------------- */
  /* 1. ANIMATION DES BANNIÈRES         */
  /* ---------------------------------- */

  /* Recherche les éléments de la bannière */
  var petitTitre = document.querySelector('.hero-content p:first-child')
  var grandTitre = document.querySelector('.hero-content h1')
  var description = document.querySelector('.hero-content h1 + p')
  var bouton = document.querySelector('.hero-content a')

  /* Crée une timeline pour les animations */
  var animationHero = gsap.timeline()

  /* Anime le petit titre avec TextPlugin */
  if (petitTitre) {

    /* Sauvegarde le texte original */
    var contenuTitre = petitTitre.textContent

    /* Vide temporairement le texte */
    petitTitre.textContent = ''

    /* Anime l'apparition du texte */
    animationHero.to(petitTitre, {
      duration: 2,
      text: contenuTitre
    })

  }

  /* Anime le grand titre */
  if (grandTitre) {

    animationHero.from(grandTitre, {
      opacity: 0,
      y: 50,
      duration: 1.2
    })

  }

  /* Anime la description */
  if (description) {

    animationHero.from(description, {
      opacity: 0,
      y: 30,
      duration: 1
    })

  }

  /* Anime le bouton */
  if (bouton) {

    animationHero.from(bouton, {
      opacity: 0,
      y: 20,
      duration: 0.8
    })

  }


  /* ---------------------------------- */
  /* 2. ANIMATION DES SECTIONS          */
  /* ---------------------------------- */

  /* Anime la deuxième section au défilement */
  gsap.from('main section:nth-child(2)', {
    opacity: 0,
    y: 60,
    duration: 1.2,

    scrollTrigger: {
      trigger: 'main section:nth-child(2)',
      start: 'top 85%',
      toggleActions: 'play reverse play reverse'
    }
  })


  /* Anime la troisième section au défilement */
  gsap.from('main section:nth-child(3)', {
    opacity: 0,
    y: 60,
    duration: 1.2,

    scrollTrigger: {
      trigger: 'main section:nth-child(3)',
      start: 'top 85%',
      toggleActions: 'play reverse play reverse'
    }
  })


  /* ---------------------------------- */
  /* 3. ANIMATION DES CARTES            */
  /* ---------------------------------- */

  /* Anime les cartes de la grille */
  gsap.from('.card', {
    opacity: 0,
    y: 50,
    duration: 1,

    scrollTrigger: {
      trigger: '.grid',
      start: 'top 90%',
      toggleActions: 'play reverse play reverse'
    }
  })


  /* ---------------------------------- */
  /* 4. ANIMATION DU FORMULAIRE         */
  /* ---------------------------------- */

  /* Recherche la carte du formulaire */
  var formulaire = document.querySelector('#formulaire-contact')

  /* Anime le formulaire s'il existe */
  if (formulaire) {

    gsap.from(formulaire, {
      opacity: 0,
      y: 50,
      duration: 1.2,

      scrollTrigger: {
        trigger: formulaire,
        start: 'top 85%',
        toggleActions: 'play reverse play reverse'
      }
    })

  }


  /* ---------------------------------- */
  /* 5. ANIMATION SVG : EFFET D'ÉCHO    */
  /* ---------------------------------- */

  /* Anime les cercles du symbole SVG */
  gsap.fromTo('.cercle-echo',
    {
      scale: 0.5,
      opacity: 0.3
    },
    {
      scale: 1,
      opacity: 1,
      duration: 1.5,
      repeat: -1
    }
  )

}
