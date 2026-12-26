export const commissions = {
  public: 'Commission Intérêt public',
  media: 'Commission Média',
  finance: 'Commission Finance et Sponsoring',
  internationale: 'Commission Internationale',
};

export const isCommission = value => Object.hasOwn(commissions, value);
