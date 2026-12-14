module.exports = ({ config }) => {
  const projectId = process.env.EAS_PROJECT_ID || config.extra?.eas?.projectId;
  const extra = { ...config.extra };

  if (projectId) {
    extra.eas = { ...extra.eas, projectId };
  }

  return { ...config, extra };
};
