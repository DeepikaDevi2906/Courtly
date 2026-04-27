
export function getToken(){ return localStorage.getItem('cn_token') }
export function saveToken(t){ localStorage.setItem('cn_token', t) }
export function logout(){ localStorage.removeItem('cn_token') }
