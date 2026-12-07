/**
 * Informations des tarifs
 * À noter :
 * - le lien global est utilisé dans le menu
 * - possibilité d'avoir un lien par tarif (avce fallback sur le lien global)
 * - possibilité d'avoir un commentaire par tarif en plus du commentaire global
 * - `embedUrl` est la même billetterie, en version embarquable. Sa présence
 *   suffit à transformer les déclencheurs en boutons ouvrant un `<dialog>` ;
 *   l'enlever ramène de simples liens externes (cas des éditions archivées).
 *   `url` continue de servir aux vrais liens : « ouvrir dans un onglet » du
 *   dialog, et repli quand JS est désactivé.
 * - les deux URL sont écrites en entier, sans transformation au build : les
 *   paramètres d'intégration (ici les `embed`/`show*` de Skedl — on masque ce
 *   que la page porte déjà, bandeau, onglets, équipe, galerie, et on garde ce
 *   que la billetterie affiche mieux que nous, sponsors et boutique) se règlent
 *   donc ici, sans toucher au code. Penser à les faire évoluer ensemble.
 * - `layout=fill` : l'iframe remplit le sheet et la billetterie défile
 *   elle-même, ce qui garde visibles sa barre « Retour / Continuer » et son
 *   panier. Sans lui, elle se dimensionne sur son contenu et rien ne peut y
 *   rester collé à l'écran.
 */

// Billetterie retirée après l'édition du 4 décembre 2026 : sans `url`,
// `embedUrl` ni tarif, le lien du header, le dialog et son JS disparaissent,
// et l'accueil affiche le message de fin d'événement (cf. `event.isOver`).
/** @type {import("./types.js").Ticketing} */
export default {
  url: null,
  pricings: [],
};
