/**
 * TOTP (Time-based One-Time Password) Implementation
 * RFC 6238 compliant
 */

class TOTP {
  constructor() {
    this.period = 30; // 30 seconds period
    this.digits = 6;  // 6-digit codes
  }

  /**
   * Decode base32 string to Uint8Array
   */
  base32Decode(encoded) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    const cleaned = encoded.toUpperCase().replace(/[^A-Z2-7]/g, '');
    
    let bits = '';
    for (const char of cleaned) {
      const val = alphabet.indexOf(char);
      if (val === -1) continue;
      bits += val.toString(2).padStart(5, '0');
    }
    
    const bytes = [];
    for (let i = 0; i + 8 <= bits.length; i += 8) {
      bytes.push(parseInt(bits.substring(i, i + 8), 2));
    }
    
    return new Uint8Array(bytes);
  }

  /**
   * HMAC-SHA1 implementation using Web Crypto API
   */
  async hmacSha1(key, message) {
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      key,
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign']
    );
    
    const signature = await crypto.subtle.sign('HMAC', cryptoKey, message);
    return new Uint8Array(signature);
  }

  /**
   * Generate TOTP code for given secret
   */
  async generate(secret) {
    try {
      const key = this.base32Decode(secret);
      const time = Math.floor(Date.now() / 1000 / this.period);
      
      // Convert time to 8-byte big-endian buffer
      const timeBuffer = new ArrayBuffer(8);
      const timeView = new DataView(timeBuffer);
      timeView.setBigUint64(0, BigInt(time), false);
      
      const hmac = await this.hmacSha1(key, new Uint8Array(timeBuffer));
      
      // Dynamic truncation
      const offset = hmac[hmac.length - 1] & 0x0f;
      const binary = 
        ((hmac[offset] & 0x7f) << 24) |
        ((hmac[offset + 1] & 0xff) << 16) |
        ((hmac[offset + 2] & 0xff) << 8) |
        (hmac[offset + 3] & 0xff);
      
      const otp = binary % Math.pow(10, this.digits);
      return otp.toString().padStart(this.digits, '0');
    } catch (error) {
      console.error('TOTP generation error:', error);
      return null;
    }
  }

  /**
   * Get remaining seconds until code expires
   */
  getRemainingSeconds() {
    return this.period - (Math.floor(Date.now() / 1000) % this.period);
  }

  /**
   * Validate secret format
   */
  isValidSecret(secret) {
    const cleaned = secret.toUpperCase().replace(/[^A-Z2-7]/g, '');
    return cleaned.length >= 16;
  }
}

module.exports = TOTP;

