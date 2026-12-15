/*
 * One-time: generate the ECDSA P-256 keypair used to sign PrintFit Pro licenses.
 * The PRIVATE key is written to business/private/ (gitignored) and must never be
 * committed or shipped in the browser bundle. Only the public key goes to src/.
 */
import { webcrypto as crypto } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { publicKey, privateKey } = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
const pubJwk = await crypto.subtle.exportKey('jwk', publicKey)
const privJwk = await crypto.subtle.exportKey('jwk', privateKey)
// Strip fields the browser doesn't need and pin the algorithm/usage.
const cleanPub = { kty: pubJwk.kty, crv: pubJwk.crv, x: pubJwk.x, y: pubJwk.y, ext: true }
mkdirSync(resolve(root, 'business/private'), { recursive: true })
writeFileSync(resolve(root, 'business/private/license-private-key.json'), JSON.stringify(privJwk, null, 2))
writeFileSync(
  resolve(root, 'src/license-public-key.js'),
  `// Public half of the PrintFit Pro license signing key (ECDSA P-256, SHA-256).\n// Safe to publish. The private key lives offline (see business/PAYMENTS.md).\nexport const PRO_PUBLIC_JWK = ${JSON.stringify(cleanPub, null, 2)}\n`,
)
console.log('Wrote src/license-public-key.js and business/private/license-private-key.json')
