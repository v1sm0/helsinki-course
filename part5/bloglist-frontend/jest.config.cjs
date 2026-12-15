module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/testSetup.js'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest'
  }
}
