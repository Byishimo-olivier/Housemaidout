import api from './api';
import nacl from 'tweetnacl';
import { encodeBase64, decodeBase64, encodeUTF8, decodeUTF8 } from 'tweetnacl-util';

function toBase64(buf) {
  return encodeBase64(buf);
}
function fromBase64(s) {
  return decodeBase64(s);
}

export async function ensureKeys() {
  const existing = localStorage.getItem('e2ee:privateKey');
  if (!existing) {
    const kp = nacl.box.keyPair();
    localStorage.setItem('e2ee:privateKey', toBase64(kp.secretKey));
    localStorage.setItem('e2ee:publicKey', toBase64(kp.publicKey));
    // upload public key to server
    try {
      await api.put('/users/me/public-key', { publicKey: toBase64(kp.publicKey) });
    } catch (e) {
      console.warn('Failed to upload public key', e);
    }
  }
}

export async function getMyPublicKey() {
  const b = localStorage.getItem('e2ee:publicKey');
  if (!b) return null;
  return b;
}

export async function regenerateKeys() {
  const kp = nacl.box.keyPair();
  localStorage.setItem('e2ee:privateKey', toBase64(kp.secretKey));
  localStorage.setItem('e2ee:publicKey', toBase64(kp.publicKey));
  try {
    await api.put('/users/me/public-key', { publicKey: toBase64(kp.publicKey) });
  } catch (e) {
    console.warn('Failed to upload regenerated public key', e);
    throw e;
  }
}

export async function encryptForRecipient(recipientPublicKeyBase64, plaintext) {
  const recipientPk = fromBase64(recipientPublicKeyBase64);
  // generate ephemeral keypair
  const ek = nacl.box.keyPair();
  const nonce = nacl.randomBytes(nacl.box.nonceLength);
  const msgBytes = decodeUTF8(plaintext);
  const cipher = nacl.box(msgBytes, nonce, recipientPk, ek.secretKey);
  return {
    alg: 'x25519-xsalsa20poly1305',
    ciphertext: toBase64(cipher),
    nonce: toBase64(nonce),
    ephemeralPublicKey: toBase64(ek.publicKey),
  };
}

export async function decryptPayloadIfPossible(payload) {
  if (!payload) return null;
  let obj;
  try {
    if (typeof payload === 'string') obj = JSON.parse(payload);
    else obj = payload;
  } catch (e) {
    return null; // not our format
  }
  if (!obj || obj.alg !== 'x25519-xsalsa20poly1305') return null;
  const priv = localStorage.getItem('e2ee:privateKey');
  if (!priv) return null; // we don't have keys
  try {
    const cipher = fromBase64(obj.ciphertext);
    const nonce = fromBase64(obj.nonce);
    const ephPub = fromBase64(obj.ephemeralPublicKey);
    const plain = nacl.box.open(cipher, nonce, ephPub, fromBase64(priv));
    if (!plain) return null;
    return encodeUTF8(plain);
  } catch (e) {
    console.warn('Failed to decrypt payload', e);
    return null;
  }
}

export async function fetchUserPublicKey(userId) {
  const res = await api.get(`/users/${userId}/public-key`);
  return res.data?.publicKey || null;
}
