export const commissions = {
  public: 'Commission Intérêt public',
  media: 'Commission Média',
  finance: 'Commission Finance et Sponsoring',
  internationale: 'Commission Internationale',
  rh: 'Comité RH',
  redaction: 'Comité Rédaction',
  tiktok: 'Comité TikTok',
};

export const isCommission = value => Object.hasOwn(commissions, value);
