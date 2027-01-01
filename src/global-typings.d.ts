export {};

declare global {
  var ENV_ANGULAR_NODE_APP: AsyncEnv<typeof import('../env').default>;
  var ENV_ELECTRON_APP: AsyncEnv<typeof import('../env').default>;
  var ENV_MOBILE_APP: AsyncEnv<typeof import('../env').default>;
  var ENV_NPM_LIB_AND_CLI_TOOL: AsyncEnv<typeof import('../env').default>;
  var ENV_VSCODE_PLUGIN: AsyncEnv<typeof import('../env').default>;

  /**
   * @author Taon.dev.
   * Check whether running from:
   * - system command line
   * - require/import of Tnp in TypeScript files
   */
  var globalSystemToolMode: boolean;

  /**
   * @author Taon.dev
   * Occasional mute of all messages.
   */
  var muteMessages: boolean;

  /**
   * @deprecated
   */
  // var testMode: boolean;
  /**
   * @author Taon.dev
   * Taon property for hidding warning
   */
  var hideWarnings: boolean;
  /**
   * @author Taon.dev
   * Taon property for hidding infos
   */
  var hideInfos: boolean;

  /**
   * @author Taon.dev
   * Default: true.
   * Can be disabled with the "-verbose" parameter.
   */
  var hideLog: boolean;

  /**
   * @author Taon.dev
   * Prevents circular dependency installation in containers
   * when showing dependencies in other projects.
   */
  var actionShowingDepsForContainer: boolean | undefined;

  /**
   * @author Taon.dev
   * Automatically chooses parameters.
   * Useful in global tool mode and VS Code plugins.
   */
  var taonNonInteractive: boolean | undefined;

  /**
   * @author Taon.dev
   * Taon property - for rembering parent name if action(build,reslease) is from parent
   */
  var taonBuildingFromParentName: string | undefined;

  /**
   * @author Taon.dev
   * When true, the CLI uses a single-file version
   * with bundled node_modules.
   */
  var taonUsingBundledCliMode: boolean | undefined;

  /**
   * @author Taon.dev
   * Taon colorless mode
   */
  var tnpNoColorsMode: boolean | undefined;

  /**
   * @author Taon.dev
   * Global ora spinner for cli
   */
  var spinner: import('ora').Ora;
}

type AsyncEnv<T> = T extends (...args: infer A) => infer R
  ? (...args: A) => Promise<Awaited<R>>
  : T extends readonly unknown[]
    ? Promise<T>
    : T extends object
      ? { [K in keyof T]: AsyncEnv<T[K]> }
      : Promise<T>;