# Fiche AMO

Textes à copier dans le formulaire de soumission. Locale par défaut: anglais, puis ajouter le français dans "Manage translations" (ou l'inverse).

## Champs fixes

| Champ | Valeur |
|-------|--------|
| Name | Auto Resume for YouTube Music |
| Add-on URL (slug) | `auto-resume-for-youtube-music` |
| Category | Photos, Music & Videos |
| License | MIT |
| Support email | vide |
| Support website | https://github.com/hokanosekai/ytm-autoresume/issues |
| Homepage | https://github.com/hokanosekai/ytm-autoresume |
| Privacy policy | non (aucune donnée collectée) |
| Requires payment / non-free service | non |
| Icon | `icons/icon-128.png` |
| Platforms | Firefox (desktop). Android: non coché tant que pas testé |

## English

**Summary** (250 chars max)

> Keeps YouTube Music playing when you are away from the keyboard: automatically answers "Yes" to the "Video paused. Continue watching?" popup.

**Description**

> YouTube Music pauses playback after a while without interaction and waits for you to confirm you're still there. This add-on confirms it automatically.
>
> - Runs only on music.youtube.com
> - Detects the dialog by its structure, not its text: works in any interface language
> - No permissions, no network requests, no data collected
> - Open source, about 40 lines of code: https://github.com/hokanosekai/ytm-autoresume
>
> Not affiliated with or endorsed by YouTube or Google.

## Français

**Résumé** (250 caractères max)

> YouTube Music coupe la musique avec "Vidéo mise en pause. Poursuivre la lecture ?" quand tu restes loin du clavier. Cette extension répond "Oui" à ta place et la lecture continue.

**Description**

> Après un moment sans interaction, YouTube Music met la lecture en pause et attend que tu confirmes ta présence. Cette extension confirme toute seule.
>
> - Active uniquement sur music.youtube.com
> - Repère la popup par sa structure, pas par son texte : marche quelle que soit la langue de l'interface
> - Aucune permission, aucune requête réseau, aucune donnée collectée
> - Code source ouvert, une quarantaine de lignes : https://github.com/hokanosekai/ytm-autoresume
>
> Sans lien avec YouTube ni Google.

## Notes pour les relecteurs (champ "Notes to Reviewer")

> Content script only, no permissions. It clicks the confirm button of YouTube Music's "Video paused. Continue watching?" dialog (ytmusic-you-there-renderer). To trigger the dialog, leave music playing without any interaction for a long time. Source is not minified.
