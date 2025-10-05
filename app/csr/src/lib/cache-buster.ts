export const semverGreaterThan = (versionA: string, versionB: string) => {
  const coreVersionA = versionA.split("+")[0] as string;
  const coreVersionB = versionB.split("+")[0] as string;

  const versionsA = coreVersionA.split(/\./g);
  const versionsB = coreVersionB.split(/\./g);

  const buildVersionA = (versionA.split("+").length > 1 ? versionA.split("+")[1] : "0") as string;
  const buildVersionB = (versionB.split("+").length > 1 ? versionB.split("+")[1] : "0") as string;

  versionsA.push(buildVersionA);
  versionsB.push(buildVersionB);

  while (versionsA.length || versionsB.length) {
    const a = Number(versionsA.shift());
    const b = Number(versionsB.shift());

    if (a === b) continue;
    return a > b || Number.isNaN(b);
  }
  return false;
};
