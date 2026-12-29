import {anatomyModules, anatomyReferences} from './dev/anatomy.mjs'

export const paintingAssets = [
 'lab.css','lab.mjs','brush.mjs','pilot.css','pilot.mjs','paint-transfer.mjs',
 'control.mjs','edges.mjs','color.mjs','lighting.mjs','interaction.mjs','finish.mjs','challenge.mjs',
 'nose.mjs','nose-reference.webp','eye.mjs','eye-reference.webp','lips.mjs','lips-reference.webp',
 ...anatomyModules,...anatomyReferences,
].map(file => 'dev/' + file)

// Keep the LAN server allowlist and the offline download identical.
export const assets=[
 'index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','shell.js','hub.mjs',
 'draw.html','style.css','app.js','icons.js','pose.png',
 'music.html','music.css','music.js','lessons.js','audio.js',
 'paint.html',...paintingAssets,
]
