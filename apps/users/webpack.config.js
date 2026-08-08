const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

module.exports = {
  resolve: {
    alias: {
      '@crm-system/kafka': join(__dirname, '../../libs/kafka/src/index.ts'),
      '@crm-system/redis': join(__dirname, '../../libs/redis/src/index.ts'),
      '@crm-system/queue': join(__dirname, '../../libs/queue/src/index.ts'),
      '@crm-system/database': join(__dirname, '../../libs/database/src/index.ts'),
      '@crm-system/shared-utils': join(__dirname, '../../libs/shared/utils/src/index.ts'),

      '@application': join(__dirname, 'src/application'),
      '@domain': join(__dirname, 'src/domain'),
      '@infrastructure': join(__dirname, 'src/infrastructure'),
    },
  },
  output: {
    path: join(__dirname, 'dist'),
    clean: true,
    ...(process.env.NODE_ENV !== 'production' && {
      devtoolModuleFilenameTemplate: '[absolute-resource-path]',
    }),
  },
  plugins: [
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      optimization: false,
      outputHashing: 'none',
      generatePackageJson: false,
      sourceMap: true,
    }),
  ],
};
