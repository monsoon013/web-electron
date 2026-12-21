module.exports = {
  packagerConfig: {
    asar: true,
    ignore: [
      /^\/\.git/,
      /^\/\.env\.example$/
    ]
  },
  makers: [
    {
      name: '@electron-forge/maker-squirrel', //instalador para Windows
      config: { name: 'portfolio' }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['win32', 'darwin']
    }
  ]
};