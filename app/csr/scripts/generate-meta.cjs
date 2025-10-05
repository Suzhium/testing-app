// biome-ignore lint:
const fs = require("fs");
const { execSync } = require("node:child_process");

const packageJson = require("../package.json");

const getGitAuthor = () => {
  try {
    const author = execSync("git log -1 --pretty=format:'%an'").toString().trim();
    return author.length > 4 ? `${author.slice(0, 2)}****${author.slice(-2)}` : "REDACTED";
  } catch {
    return "";
  }
};

const getGitHash = () => {
  try {
    return execSync("git rev-parse HEAD").toString().trim();
  } catch {
    return "";
  }
};

const getGitBranch = () => {
  try {
    return execSync("git rev-parse --abbrev-ref HEAD").toString().trim();
  } catch {
    return "";
  }
};

const appVersion = packageJson.version;

const coreVersion = appVersion.split("+")[0];
let buildVersion = 0;
try {
  const metaFile = fs.readFileSync('./app/csr/public/meta.json', 'utf8');
  const metaData = JSON.parse(metaFile);
  if (metaData.version) {
    // Extract build version from the current version (format: coreVersion-buildVersion)
    const versionParts = metaData.version.split('+');
    if (versionParts.length > 1) {
      // Get the current build version and increment it
      const currentBuildVersion = Number(versionParts[1]);
      buildVersion = Number.isNaN(currentBuildVersion) ? 0 : currentBuildVersion;
    }
  }
} catch {
  // If file not found or any other error, start from 0
  buildVersion = 0;
}

const jsonData = {
  version: `${coreVersion}+${buildVersion + 1}`,
  branch: getGitBranch(),
  lastModifiedAt: new Date().toISOString(),
  lastAuthor: getGitAuthor(),
};

const jsonContent = JSON.stringify(jsonData);

// Check if branch name follows the pattern 'xxxxxx-x.x.x' with multiple digits per version segment
if (/^[a-zA-Z]+-\d+\.\d+\.\d+$/.test(jsonData.branch)) {
  fs.writeFile("./app/csr/public/meta.json", jsonContent, "utf8", (err) => {
    if (err) {
      console.error("An error occured while writing JSON Object to meta.json");
      return console.log(err);
    }

    console.info("meta.json file has been saved with latest version number");

    // Add code to also update package.json
    const localPackage = { ...packageJson };
    localPackage.version = jsonData.version;
    fs.writeFile("./app/csr/package.json", JSON.stringify(localPackage, null, 2), "utf8", (err) => {
      if (err) {
        console.error("An error occured while writing JSON Object to package.json");
        return console.log(err);
      }
      console.info("package.json file has been updated with latest version number");
    });
  });
}

module.exports = { getGitAuthor, getGitHash };
