import {createHash} from 'node:crypto';

export function getStringHash(str: string) {
    return createHash('sha256').update(str).digest('hex');
}
