import {createHash} from 'crypto';

export function getStringHash(str) {
    return createHash('sha256').update(str).digest('hex');
}
