export const glassClass='agu-glass';
export function glassAttributes({translucent=false}={}){if(typeof translucent!=='boolean')throw new TypeError('translucent must be boolean');return {class:glassClass,'data-translucent':String(translucent)}}
