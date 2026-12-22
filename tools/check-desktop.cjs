// Runs at the end of every desktop build (package.json, build.afterPack): the
// package has to carry koffi's native file for the system it is FOR, or the
// game starts without Steam and says so nowhere the player looks. The build
// fails instead.
const { existsSync } = require('node:fs');
const { join } = require('node:path');

/** Where koffi looks for its file inside a packed game. */
const placesFor = (resources, system) => [
  join(resources, 'app.asar.unpacked/node_modules/@koromix', `koffi-${system}-x64`, `${system}_x64/koffi.node`),
  join(resources, 'koffi', `${system}_x64/koffi.node`),
];
const missing = (out, system) => {
  const resources = join(out, 'resources'), lib = system === 'win32' ? 'win64/steam_api64.dll' : 'linux64/libsteam_api.so';
  return [
    placesFor(resources, system).some(existsSync) ? null : `koffi's native file for ${system}`,
    existsSync(join(resources, 'app.asar.unpacked/steamworks_sdk/redistributable_bin', lib)) ? null : `the Steamworks SDK's ${lib}`,
  ].filter(Boolean);
};

module.exports = async ({ appOutDir, electronPlatformName }) => {
  const gone = missing(appOutDir, electronPlatformName);
  if (gone.length) throw new Error(`${appOutDir} would start without Steam, it lacks ${gone.join(' and ')} (tools/koffi-win.mjs, STRUCTURE.md)`);
  console.log(`  • ${electronPlatformName}: everything Steam needs is in the package`);
};
module.exports.missing = missing;
