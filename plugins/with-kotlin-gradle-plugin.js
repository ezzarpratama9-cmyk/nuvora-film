const {withProjectBuildGradle} = require('@expo/config-plugins');

const KOTLIN_VERSION = '2.4.20';

/**
 * Expo SDK 57 writes the Kotlin Gradle plugin without an explicit version.
 * React Native 0.86 then resolves its older 2.1.x compiler, which cannot read
 * Kotlin 2.4 metadata shipped by the Google Cast dependency. Pin the root
 * buildscript classpath to a compiler that can read that metadata.
 */
module.exports = function withKotlinGradlePlugin(config) {
  return withProjectBuildGradle(config, cfg => {
    let contents = cfg.modResults.contents;
    const dependencyPattern =
      /classpath\s*\(\s*(['"])org\.jetbrains\.kotlin:kotlin-gradle-plugin(?::[^'"]*)?\1\s*\)/;

    if (dependencyPattern.test(contents)) {
      contents = contents.replace(
        dependencyPattern,
        `classpath('org.jetbrains.kotlin:kotlin-gradle-plugin:${KOTLIN_VERSION}')`,
      );
    } else if (
      contents.includes('org.jetbrains.kotlin:kotlin-gradle-plugin') &&
      contents.includes(KOTLIN_VERSION)
    ) {
      // The requested version is already pinned; leave the file unchanged.
    } else {
      throw new Error(
        '[NUVORA] Could not find the Kotlin Gradle plugin classpath in android/build.gradle. ' +
          'The generated Gradle template may have changed; refusing to build with an unverified Kotlin compiler.',
      );
    }

    cfg.modResults.contents = contents;
    return cfg;
  });
};
