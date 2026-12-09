// Boots the desktop's haxcms-nodejs shim (dist/src/haxcms-nodejs.server.js)
// outside Electron against a throwaway home directory and checks that it
// starts, stays on loopback, creates a site, refuses cross-origin writes, and
// keeps its private config in ~/.haxcmsconfig, outside every site.
// Run with: npm test
// https://github.com/haxtheweb/issues/issues/3255
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");

const home = fs.mkdtempSync(path.join(os.tmpdir(), "haxdesktop-smoke-"));
process.env.HOME = home;
process.env.USERPROFILE = home;
process.env.PORT = process.env.PORT || "3456";
// the shim must ignore an inherited LAN bind
process.env.HAXCMS_HOST = "0.0.0.0";

const shim = require(path.join(__dirname, "..", "dist", "src", "haxcms-nodejs.server.js"));

async function run() {
  const port = await shim.serverReady;
  const host = shim.getListenHost();
  assert.strictEqual(host, "127.0.0.1", "no-login server must bind loopback");
  const origin = `${shim.serverProtocol}://${host}:${port}`;

  const home200 = await fetch(`${origin}/`);
  assert.strictEqual(home200.status, 200, "dashboard loads");

  const settingsJs = await (await fetch(`${origin}/system/api/v1/session/connection-settings`, {
    headers: { "Sec-Fetch-Site": "same-origin" },
  })).text();
  const tokenMatch = settingsJs.match(/"token":"([^"]+)"/);
  const jwtMatch = settingsJs.match(/appSettings\.jwt = "([^"]+)"/);
  assert.ok(tokenMatch && jwtMatch, "connection-settings hands the local editor its token");
  const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${jwtMatch[1]}`,
    "X-HAXCMS-User-Token": tokenMatch[1],
  };
  const body = JSON.stringify({ site: { name: "smoke" }, theme: { name: "clean-one" } });

  const evil = await fetch(`${origin}/system/api/v1/sites`, {
    method: "POST",
    headers: Object.assign({ Origin: "http://evil.example" }, headers),
    body: body,
  });
  assert.strictEqual(evil.status, 403, "cross-origin write is refused");

  const rebind = await fetch(`${origin}/system/api/v1/sites`, {
    method: "POST",
    headers: Object.assign({ Host: `rebind.example:${port}`, Origin: `http://rebind.example:${port}` }, headers),
    body: body,
  });
  assert.strictEqual(rebind.status, 403, "DNS-rebinding write is refused");

  const created = await fetch(`${origin}/system/api/v1/sites`, {
    method: "POST",
    headers: Object.assign({ Origin: origin }, headers),
    body: body,
  });
  assert.strictEqual(created.status, 200, "same-origin site creation works");
  assert.ok(fs.existsSync(path.join(home, "_sites", "smoke", "site.json")), "site written under the home directory");

  const siteJson = await fetch(`${origin}/_sites/smoke/site.json`);
  assert.strictEqual(siteJson.status, 200, "new site is served");

  checkPrivateConfigHome();
}

// The desktop's private config (admin credentials, and with the cascade the
// siteData / system / user scopes) lives in ~/.haxcmsconfig, never inside a
// site, whose _config is public and gets exported and published.
// https://github.com/haxtheweb/issues/issues/3447
function checkPrivateConfigHome() {
  const configHome = path.join(home, ".haxcmsconfig");
  const siteDirectory = path.join(home, "_sites", "smoke");
  assert.ok(fs.existsSync(path.join(configHome, ".user")), "admin credentials are in ~/.haxcmsconfig");
  for (const secret of [".user", ".initial-admin-password", ".isHAXcmsConfig"]) {
    assert.ok(
      !fs.existsSync(path.join(siteDirectory, "_config", secret)),
      `the site's public _config holds no ${secret}`,
    );
  }
  // haxcms-nodejs releases before the private cascade have no resolver
  let resolveStorage;
  try {
    ({ resolveStorage } = require("@haxtheweb/haxcms-nodejs/dist/lib/storageResolver.js"));
  } catch (e) {
    console.log("private cascade not in this haxcms-nodejs; scope checks skipped");
    return;
  }
  const { discoverConfigPath } = require("@haxtheweb/haxcms-nodejs/dist/lib/discoverConfigPath.js");
  assert.strictEqual(discoverConfigPath, configHome, "HAXcms config resolves to ~/.haxcmsconfig");
  const manifest = JSON.parse(fs.readFileSync(path.join(siteDirectory, "site.json"), "utf8"));
  const site = { siteDirectory: siteDirectory, manifest: manifest };
  for (const scope of ["siteData", "system"]) {
    const directory = resolveStorage(scope, { site: site }).directory;
    assert.ok(
      directory.startsWith(configHome + path.sep) || directory === configHome,
      `${scope} resolves inside ~/.haxcmsconfig (${directory})`,
    );
    assert.ok(!directory.startsWith(siteDirectory + path.sep), `${scope} never resolves inside the site`);
  }
  assert.strictEqual(
    resolveStorage("site", { site: site }).directory,
    path.join(siteDirectory, "_config"),
    "the public site scope is the site's own _config",
  );
}

run()
  .then(() => {
    console.log("smoke test passed");
  })
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => {
    shim.server.close();
    // the shim runs from the home directory; Windows won't remove a folder
    // that is the working directory or still has files open in it
    process.chdir(os.tmpdir());
    try {
      fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch (e) {
      console.warn(`could not remove ${home}: ${e.code || e.message}`);
    }
    // haxcms-nodejs keeps timers (upload sweeper, rate limiters) alive
    setTimeout(() => process.exit(process.exitCode || 0), 200).unref();
  });
