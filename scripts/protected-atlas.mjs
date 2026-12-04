import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const sha=value=>crypto.createHash('sha256').update(value).digest('hex');

// Narrow exceptions explicitly requested by Yann on 21 November 2026.
// The original protected manifest is preserved and checked before edits apply.
export function authorizedYannHTML(original){
  const star='<span>✳</span>';
  const link=/<a class="bio-link" href="https:\/\/www\.tiktok\.com\/@novaia\.org">[\s\S]*?<\/a>/g;
  if(original.split(star).length!==2||(original.match(link)||[]).length!==1)throw Error('Unexpected original Yann markup.');
  return original.replace(star,'').replace(link,'').replace('Admis au D2E','Programme D2E');
}

// NovaLove portraits requested by Yann on 4 December 2026.
// Reverting these exact edits must recover the historical NovaLove page byte for byte.
const novaLovePortraitEdits = [
  {
    before: `    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=DM+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="/css/novalovestyles.css?v=20261120-final" />
    <script
      async
      src="https://www.googletagmanager.com/gtag/js?id=G-ND6F0PPNE7"
    ></script>
    <script>
`,
    after: `    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=DM+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="/css/novalovestyles.css?v=20261120-final" />
    <link rel="stylesheet" href="/css/novalove-portraits.css" />
    <script
      async
      src="https://www.googletagmanager.com/gtag/js?id=G-ND6F0PPNE7"
    ></script>
    <script>
`,
  },
  {
    before: `          <p class="purchase-note">
            Livre papier · En français · Commande sur Amazon
          </p>
        </div>
        <figure class="book-scene">
          <div class="scene-top">
            <span><span class="novalove-name">NovaLove</span></span
            ><span>par Yann Wirtz</span>
          </div>
          <div class="book-object">
            <picture
              ><source
                srcset="/images/couvertureavant.webp"
                type="image/webp" />
              <img
                src="/images/couvertureavant.png"
                width="454"
                height="661"
                alt="Couverture du livre NovaLove, noire avec le symbole bleu et violet original"
                fetchpriority="high"
            /></picture>
          </div>
          <figcaption>
            Le prochain chapitre,<br /><em>c’est toi.</em>
          </figcaption>
          <span class="scene-caption">Une rupture… ou ta renaissance.</span>
`,
    after: `          <p class="purchase-note">
            Livre papier · En français · Commande sur Amazon
          </p>
        </div>
        <figure class="book-scene">
          <div class="book-object">
            <picture>
              <source
                type="image/webp"
                srcset="/images/novalove/nova-femme-livre-420.webp 420w, /images/novalove/nova-femme-livre-826.webp 826w"
                sizes="(max-width: 390px) calc(92vw - 85px), (max-width: 760px) 274px, (max-width: 1100px) 32vw, 386px"
                width="826"
                height="1402"
              />
              <img
                class="nova-portrait nova-portrait--hero"
                src="/images/couvertureavant.png"
                width="454"
                height="661"
                alt="Couverture du livre NovaLove, noire avec le symbole bleu et violet original"
                fetchpriority="high"
              />
            </picture>
          </div>
          <figcaption>
            Le prochain chapitre,<br /><em>c’est toi.</em>
          </figcaption>
          <span class="scene-caption">Une rupture… ou ta renaissance.</span>
`,
  },
  {
    before: `          <p>
            Son ton peut bousculer. L’extrait est là pour te laisser le
            découvrir et choisir s’il te correspond.
          </p>
        </div>
      </section>
      <section
        class="order-section wrap section-space"
        id="commander"
        aria-labelledby="order-title"
        data-sticky-end
      >
        <div class="order-card">
          <div class="order-art" aria-hidden="true">
            <img
              src="/images/couvertureavant.webp"
              width="454"
              height="661"
              loading="lazy"
              alt=""
            />
          </div>
          <div class="order-copy">
`,
    after: `          <p>
            Son ton peut bousculer. L’extrait est là pour te laisser le
            découvrir et choisir s’il te correspond.
          </p>
        </div>
        <div class="nova-portrait-stage">
          <img
            class="nova-portrait nova-portrait--voice"
            src="/images/novalove/nova-homme-764.webp"
            srcset="/images/novalove/nova-homme-420.webp 420w, /images/novalove/nova-homme-764.webp 764w"
            sizes="(max-width: 390px) calc(66vw - 26px), (max-width: 760px) 232px, (max-width: 1100px) 31vw, 394px"
            width="764"
            height="1390"
            alt="Nova sous sa forme masculine"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section
        class="order-section wrap section-space"
        id="commander"
        aria-labelledby="order-title"
        data-sticky-end
      >
        <div class="order-card">
          <div class="order-art" aria-hidden="true">
            <img
              class="nova-portrait nova-portrait--order"
              src="/images/novalove/nova-homme-livre-869.webp"
              srcset="/images/novalove/nova-homme-livre-450.webp 450w, /images/novalove/nova-homme-livre-869.webp 869w"
              sizes="(max-width: 390px) calc(100vw - 90px), (max-width: 760px) 287px, (max-width: 1100px) 34vw, 390px"
              width="869"
              height="1395"
              loading="lazy"
              alt=""
            />
          </div>
          <div class="order-copy">
`,
  },
];

export function expectedProtectedHash(file,originalHash,root){
  if(file==='novalove.html'){
    const updated=fs.readFileSync(path.join(root,file),'utf8');
    let original=updated;
    for(const {before,after} of novaLovePortraitEdits){
      if(original.split(after).length!==2)throw Error('Missing or duplicated authorized NovaLove portrait markup.');
      original=original.replace(after,before);
    }
    if(sha(original)!==originalHash)throw Error('NovaLove changed outside the authorized portrait additions.');
    return sha(updated);
  }
  if(file!=='yann/index.html')return originalHash;
  const original=fs.readFileSync(path.join(root,'tests/fixtures/yann-before-authorized-edits.html'));
  if(sha(original)!==originalHash)throw Error('Original Yann fixture no longer matches the protected baseline.');
  return sha(authorizedYannHTML(original.toString('utf8')));
}
