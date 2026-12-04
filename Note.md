Table user
- nom
- mot de passe 
- budget

Table typeDestinataire
- id
- libelle

Table occasion
- id
- libelle

Table categorie
- id 
- libelle

Table cadeau 
- id 
- libelle
- photo
- prix
- lieu de vente
- description
- note(moyenne)

Table occasionCadeau
- idoccasion
- idcadeau

Table destCadeau
- iddestinataire
- idcadeau

Table categoriecadeau
- idcategorie
- idcadeau

Moyenne = somme de note / nb de note

ex : 3 utilisateur notent : 2,3 et 4 

note = 2+3+4/3

Table wishList
- id
- idUser
- idcadeau


Table historique
- id
- idUser
- date
- idcadeau

- Page :
    - login / inscription
    - Accueil :
        - Bouton find gift
        - affichage de categorie cadeau
        - affichage de favoris
        - acces a l historique
    - Choix de destinataire : (formulaire 1)
    - Choix de l'occasion : (formulaire 2)
    - Choix du budget : (formulaire 3)
    - Centre d'interet : (formulaire 4)
    - Gift recommendation : (resultat)
        - liste de tous les cadeaux
    - page detail du cadeau 
    - page historique 
    - Page Random gift
    
pkill -f "node .*vite"
npm run dev

pkill -f "node .*vite"
cd /home/sariaka/s5-10nov26/GiftFinder/GiftFinder/giftfinder
npm run dev


cd /home/sariaka/s5-10nov26/GiftFinder/GiftFinder/giftfinder
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init GiftFinder com.giftfinder.app --web-dir=dist
npm run build
npx cap add android
npx cap sync android
npx cap open android




mkdir -p ~/android-studio
tar -xf android-studio-rabbit2-patch2-linux.tar.gz -C ~/android-studio --strip-components=1
~/android-studio/bin/studio.sh

Pour produire directement sans passer par le menu :
cd /home/sariaka/s5-10nov26/GiftFinder/GiftFinder/giftfinder/android
./gradlew assembleDebugUnable to process request due to missing initial state. This may happen if browser sessionStorage is inaccessible or accidentally cleared. Some specific scenarios are - 1) Using IDP-Initiated SAML SSO. 2) Using signInWithRedirect in a storage-partitioned 
