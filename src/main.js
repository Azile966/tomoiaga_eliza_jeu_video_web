/* ---------------------------------- */
/* IMPORTATIONS                       */
/* ---------------------------------- */

import './style.css'

import '@fontsource/medievalsharp'

import { setupCounter } from './counter.js'

import { gsapAnimations } from './gsap.js'

import emailjs from '@emailjs/browser'

import PhotoSwipeLightbox from 'photoswipe/lightbox'

import 'photoswipe/style.css'

import musiqueAmbiance from './assets/audio/freesound_community-creepy-ambience-17861.mp3'

import sonCle from './assets/audio/freesound_community-key-get-39925.mp3'


/* ---------------------------------- */
/* ANIMATIONS                         */
/* ---------------------------------- */

/* Lance les animations du site */
gsapAnimations()


/* ---------------------------------- */
/* GALERIE PHOTOSWIPE                  */
/* ---------------------------------- */

/* Configure la galerie PhotoSwipe */
var galerie = new PhotoSwipeLightbox({
  gallery: '#galerie-niveaux',
  children: 'a',
  pswpModule: function() {
    return import('photoswipe')
  }
})

/* Active la galerie */
galerie.init()


/* ---------------------------------- */
/* CHANGEMENT DE THÈME                */
/* ---------------------------------- */


var boutonTheme = document.querySelector('#theme-toggle')

/* Vérifie si le bouton existe */
if (boutonTheme) {

  /* Récupère le thème sauvegardé */
  var themeSauvegarde = localStorage.getItem('theme')

  
  if (!themeSauvegarde) {
    themeSauvegarde = 'dark'    /* Utilise le thème sombre par défaut */
  }

  /* Applique le thème sauvegardé */
  document.documentElement.setAttribute('data-theme', themeSauvegarde)

  boutonTheme.checked = themeSauvegarde === 'dark' /* Met à jour le bouton */

  /* Détecte un changement de thème */
  boutonTheme.addEventListener('change', function() {

    /* Choisit le nouveau thème */
    var nouveauTheme = 'light'

    if (boutonTheme.checked) {
      nouveauTheme = 'dark'
    }

    /* Applique le thème */
    document.documentElement.setAttribute('data-theme', nouveauTheme)

    localStorage.setItem('theme', nouveauTheme) /* Sauvegarde le choix */

  })

}


/* ---------------------------------- */
/* MUSIQUE D'AMBIANCE                 */
/* ---------------------------------- */

var musique = new Audio()

/* Désactive le préchargement */
musique.preload = 'none'

/* Définit le fichier audio */
musique.src = musiqueAmbiance

musique.loop = true

musique.volume = 0.3

/* Recherche le bouton audio */
var boutonAudio = document.querySelector('#bouton-audio')

/* Vérifie si le bouton existe */
if (boutonAudio) {

  /* Détecte un clic */
  boutonAudio.addEventListener('click', function() {

    /* Vérifie si la musique est arrêtée */
    if (musique.paused) {

      
      musique.play()

      /* Change le texte du bouton */
      boutonAudio.textContent = 'Audio : activé'

    } else {

      
      musique.pause()

      /* Change le texte du bouton */
      boutonAudio.textContent = 'Audio : désactivé'

    }

  })

}


/* ---------------------------------- */
/* EFFET SONORE DE LA CLÉ             */
/* ---------------------------------- */

var effetCle = new Audio(sonCle)

effetCle.volume = 0.5


/* ---------------------------------- */
/* FORMULAIRE DE CONTACT              */
/* ---------------------------------- */

/* Recherche le formulaire */
var formulaire = document.querySelector('#formulaire-contact')

/* Recherche le message de résultat */
var statut = document.querySelector('#statut-envoi')

/* Vérifie que le formulaire existe */
if (formulaire) {

  /* Détecte l'envoi du formulaire */
  formulaire.addEventListener('submit', function(event) {

    /* Empêche le rechargement de la page */
    event.preventDefault()

    /* Envoie les informations avec EmailJS */
    emailjs.sendForm(
      'service_eliza',
      'template_18pc76i',
      formulaire,
      'RVZqvIwh7ZaV7PPvq'
    )

    /* Affiche le résultat de l'envoi */
    .then(function() {

      statut.textContent = 'Votre message a été envoyé avec succès !'
      statut.className = 'mt-4 text-center text-success'

      /* Joue le son de la clé après un envoi réussi */
      effetCle.currentTime = 0
      effetCle.play()

      /* Vide les champs */
      formulaire.reset()

    },

    /* Affiche une erreur si l'envoi échoue */
    function(erreur) {

      statut.textContent = 'Une erreur est survenue. Veuillez réessayer.'
      statut.className = 'mt-4 text-center text-error'

      /* Affiche l'erreur dans la console */
      console.log('Erreur EmailJS :', erreur)

    })

  })

}
