# Prompts d'images des guides (rendu photo réaliste)

Un prompt par guide, à copier tel quel dans ton IA image. Ils sont en anglais : la plupart des
générateurs d'images le comprennent mieux. Les cinq partagent le même rendu (photo de reportage
nature et voyage, lumière naturelle) pour que la rubrique soit cohérente.

## Règles communes

- **Format** : paysage 16:9, 1600 × 900 px au minimum.
- **Rendu** : photo réaliste, comme prise avec un appareil professionnel (les réglages d'objectif
  sont dans chaque prompt).
- **Scènes génériques** : étangs, roselières, oiseaux, marché, rue de petite ville, sans monument
  réel identifiable (château Naillac, abbaye…). Une fausse photo d'un lieu précis montrerait des
  détails faux et tromperait le visiteur.
- **Aucun texte** dans l'image (enseignes, étiquettes, panneaux).
- **Visages** : personnes de dos ou de loin, pour éviter les visages et les mains ratés.
- Le site affichera la mention « Photo générée par IA » sous chaque image.

Si ton outil accepte un **prompt négatif**, utilise celui-ci pour les cinq :

```
illustration, painting, watercolor, drawing, cartoon, anime, 3D render, CGI, plastic skin,
overprocessed HDR, oversaturated colors, text, letters, words, signs, watermark, logo, signature,
frame, border, close-up faces, distorted hands, extra limbs, mountains, palm trees, sea, beach
```

## Fichiers à me rendre

Enregistre chaque image sous le nom indiqué (format `.webp` ou `.jpg`) et dépose-les dans
`frontend/public/images/guides/`. Je les branche ensuite (image en tête du guide, carte de la liste,
aperçu sur Facebook et WhatsApp).

---

### 1. Que faire en Brenne avec des enfants ? — `brenne-avec-des-enfants.webp`

```
Professional travel photograph, wide landscape 16:9, shot on a full-frame DSLR with a 35mm lens at
f/4, natural light, realistic colors, fine detail, slight film grain. A family seen from behind —
two adults and two young children in rain boots — standing on a wooden boardwalk at the edge of a
calm shallow pond in the flat wetland countryside of central France. One child holds binoculars and
points at a grey heron standing in the reeds about twenty meters away. Tall golden reed beds, oak
trees and flat green meadows in the background, a few soft white clouds, late spring morning light.
Authentic documentary style, candid moment, no posing. No text.
```

Texte alternatif : « Une famille observe un héron depuis un ponton au bord d’un étang. »

### 2. Observer les oiseaux en Brenne — `observer-les-oiseaux-en-brenne.webp`

```
Professional wildlife photograph of common cranes (Grus grus) in flight over a wetland pond in
central France at sunset, wide landscape 16:9. Shot on a full-frame mirrorless camera with a
500mm telephoto lens at f/5.6, 1/2000s, ISO 800, slight natural noise, realistic colors, no
retouching. Seven to nine cranes fly from left to right in a loose, irregular line, at slightly
different heights and wing positions, as in a real candid shot. Each crane is anatomically
correct: uniformly ash-grey body and wings, darker grey-black flight feathers at the wing tips,
black and white head and neck pattern, small red crown patch, long neck stretched straight
forward, long dark legs trailing behind the tail, bushy grey tertial feathers. Wingspan about
twice the body length. Behind them, a warm orange and pale gold sky with thin clouds; below, a
calm shallow pond reflecting the birds and the sky, dense golden reed beds in the foreground,
slightly out of focus, and a dark line of oak trees on the far bank. Atmosphere: quiet winter
evening, soft haze, low sun behind the trees. Authentic nature documentary photo, like a winning
image in a birdwatching magazine. No people, no text.
```

Prompt négatif propre à cette image (en plus du prompt négatif commun) :

```
white stork, stork, heron, egret, swan, goose, white birds, white bodies, black and white wings,
short neck, short legs, extra legs, extra wings, extra heads, fused birds, identical birds,
perfectly symmetrical formation, cartoon birds, oversaturated sunset
```

Texte alternatif : « Des grues cendrées survolent un étang au coucher du soleil. »

### 3. Que faire quand il pleut — `que-faire-quand-il-pleut.webp`

```
Professional street photograph, wide landscape 16:9, shot on a full-frame camera with a 50mm lens
at f/2, overcast rainy afternoon, realistic colors, shallow depth of field. A quiet street in a
small old town in central France: wet cobblestones with reflections, old pale limestone houses with
grey slate roofs and painted wooden shutters, warm light glowing from a shop window. Two people
seen from behind walk away from the camera under a red umbrella. Soft drizzle visible against the
darker background. Authentic, calm, cosy atmosphere. No readable text, no signs, no shop names.
```

Texte alternatif : « Une rue de petite ville sous la pluie, avec deux promeneurs sous un parapluie rouge. »

### 4. Un week-end en Brenne — `week-end-en-brenne.webp`

```
Professional landscape photograph, wide landscape 16:9, shot on a full-frame camera with a 24mm
lens at f/8, late afternoon summer light, long soft shadows, realistic colors, high detail. The
flat wetland countryside of central France seen from a slight rise: several shallow ponds
reflecting a blue sky with scattered clouds, reed beds, hedgerows, small oak woods and green
meadows. A narrow country road winds between the ponds with one small car far away. A white egret
stands in the shallow water in the middle distance. Peaceful, open, inviting. Authentic travel
magazine style, no people close up, no text.
```

Texte alternatif : « Paysage d’étangs, de roselières et de bois traversé par une petite route de campagne. »

### 5. Les marchés autour du Blanc — `marches-autour-du-blanc.webp`

```
Professional food and travel photograph, wide landscape 16:9, shot on a full-frame camera with a
35mm lens at f/2.8, soft morning light, realistic colors, shallow depth of field. Close view of a
stall at a small-town outdoor Saturday morning market in central France: in the sharp foreground,
small pyramid-shaped goat cheeses with a natural bluish-grey ash rind on a wooden board, next to
wicker baskets of seasonal vegetables and jars of golden honey. In the soft blurred background, a
canvas market awning, old stone houses and a few shoppers seen from behind with wicker baskets.
Authentic, local, appetising. No readable text, no price tags, no labels, no signs.
```

Texte alternatif : « Un étal de marché avec des fromages de chèvre en pyramide, des légumes et du miel. »
