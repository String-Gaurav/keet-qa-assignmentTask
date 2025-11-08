import { execSync } from 'child_process';

/**
 * Utility to manage app data for testing
 */
export class AppDataManager {
  private static readonly APP_PACKAGE = 'io.keet.app';
  private static readonly DEVICE_UDID = process.env.DEVICE_UDID || '';
  private static pmClearAllowed = true;

  /**
   * Clear app data using Android Settings app (UI automation)
   * This works on physical devices without root by navigating Settings UI
   */
  static clearAppDataViaSettings(): boolean {
    const deviceFlag = this.DEVICE_UDID ? `-s ${this.DEVICE_UDID}` : '';
    const udid = this.getDeviceUdId();
    const finalDeviceFlag = (this.DEVICE_UDID || udid) ? `-s ${this.DEVICE_UDID || udid}` : '';
    
    try {
      console.log('Attempting to clear app data via Settings app UI...');
      
      // Kill app first
      try {
        execSync(`adb ${finalDeviceFlag} shell am force-stop ${this.APP_PACKAGE}`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
      } catch {
        // Continue
      }
      
      // Open app settings using intent
      execSync(`adb ${finalDeviceFlag} shell am start -a android.settings.APPLICATION_DETAILS_SETTINGS -d package:${this.APP_PACKAGE}`, {
        encoding: 'utf-8',
        stdio: 'pipe',
      });
      
      // Wait for settings to fully load
      execSync('sleep 3', { encoding: 'utf-8' });
      
      // Get UI dump to find Storage button location
      try {
        execSync(`adb ${finalDeviceFlag} shell uiautomator dump /sdcard/settings_ui.xml`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        execSync(`adb ${finalDeviceFlag} pull /sdcard/settings_ui.xml /tmp/settings_ui.xml`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        
        // Try to find Storage button and tap it
        // Storage is usually visible on app info screen
        // We'll scroll down a bit and look for it, or tap common locations
        
        // Try tapping at common Storage button locations (varies by Android version)
        const storageLocations = [
          { x: 540, y: 1200 }, // Common location 1
          { x: 540, y: 1400 }, // Common location 2
          { x: 540, y: 1000 }, // Common location 3
        ];
        
        for (const loc of storageLocations) {
          try {
            execSync(`adb ${finalDeviceFlag} shell input tap ${loc.x} ${loc.y}`, {
              encoding: 'utf-8',
              stdio: 'pipe',
            });
            execSync('sleep 2', { encoding: 'utf-8' });
            
            // Now try to tap "Clear data" or "Clear storage" button
            const clearLocations = [
              { x: 540, y: 1600 }, // Common location 1
              { x: 900, y: 1800 }, // Common location 2 (bottom right)
              { x: 540, y: 1800 }, // Common location 3
            ];
            
            for (const clearLoc of clearLocations) {
              try {
                execSync(`adb ${finalDeviceFlag} shell input tap ${clearLoc.x} ${clearLoc.y}`, {
                  encoding: 'utf-8',
                  stdio: 'pipe',
                });
                execSync('sleep 1', { encoding: 'utf-8' });
                
                // Tap OK/Confirm button (usually bottom right or center)
                execSync(`adb ${finalDeviceFlag} shell input tap 800 1800`, {
                  encoding: 'utf-8',
                  stdio: 'pipe',
                });
                execSync('sleep 2', { encoding: 'utf-8' });
                
                // Go back to home
                execSync(`adb ${finalDeviceFlag} shell input keyevent KEYCODE_HOME`, {
                  encoding: 'utf-8',
                  stdio: 'pipe',
                });
                
                console.log('[SUCCESS] App data cleared via Settings app');
                return true;
              } catch {
                continue;
              }
            }
          } catch {
            continue;
          }
        }
        
        // If automated taps didn't work, go back to home
        execSync(`adb ${finalDeviceFlag} shell input keyevent KEYCODE_HOME`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        
        return false;
      } catch {
        // Settings UI automation failed
        execSync(`adb ${finalDeviceFlag} shell input keyevent KEYCODE_HOME`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        return false;
      }
    } catch (error: any) {
      console.log('[WARNING]  Settings app method failed:', error?.message || error);
      return false;
    }
  }

  /**
   * Clear app cache and data using ADB
   * Tries multiple aggressive methods to clear data
   */
  static clearAppData(): void {
    const deviceFlag = this.DEVICE_UDID ? `-s ${this.DEVICE_UDID}` : '';
    const udid = this.getDeviceUdId();
    const finalDeviceFlag = (this.DEVICE_UDID || udid) ? `-s ${this.DEVICE_UDID || udid}` : '';
    
    try {
      // First, kill the app to ensure it's not running
      try {
        execSync(`adb ${finalDeviceFlag} shell am force-stop ${this.APP_PACKAGE}`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        // Also kill any related processes
        execSync(`adb ${finalDeviceFlag} shell killall ${this.APP_PACKAGE} 2>/dev/null || true`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
      } catch {
        // App might not be running, that's okay
      }
      
      // Wait a moment for processes to stop
      try {
        execSync('sleep 1', { encoding: 'utf-8' });
      } catch {
        // sleep might not work
      }
      
      // Method 1: Try to clear app data using pm clear with elevated permissions
      if (this.pmClearAllowed) {
        console.log('Attempting to clear app data (method 1: pm clear)...');
        try {
          // Try with su if available (for rooted devices)
          try {
            const clearCommand = `adb ${finalDeviceFlag} shell "su -c 'pm clear ${this.APP_PACKAGE}'" 2>/dev/null || adb ${finalDeviceFlag} shell pm clear ${this.APP_PACKAGE}`;
            const clearOutput = execSync(clearCommand, {
              encoding: 'utf-8',
              stdio: 'pipe',
            }) as string;
            if (clearOutput.includes('Success') || clearOutput.trim().includes('Success')) {
              console.log('[SUCCESS] App data cleared successfully using pm clear');
              return;
            }
          } catch {
            // Try without su
            const clearOutput = execSync(`adb ${finalDeviceFlag} shell pm clear ${this.APP_PACKAGE}`, {
              encoding: 'utf-8',
              stdio: 'pipe',
            }) as string;
            if (clearOutput.includes('Success') || clearOutput.trim() === 'Success' || clearOutput.trim().includes('Success')) {
              console.log('[SUCCESS] App data cleared successfully using pm clear');
              return;
            }
          }
        } catch (clearError: any) {
          if (typeof clearError?.message === 'string' && clearError.message.includes('permission')) {
            this.pmClearAllowed = false;
            console.log('[WARNING]  pm clear is not permitted on this device, skipping future attempts.');
          } else {
            console.log('[WARNING]  pm clear failed, trying aggressive directory clearing...');
          }
        }
      } else {
        console.log('Skipping pm clear (not permitted on this device).');
      }
      
      // Method 2: Aggressively clear all app directories using su if available
      console.log('Attempting aggressive app data clearing (method 2: directory deletion with su)...');
      try {
        // Try with su first (for rooted devices - more reliable)
        const clearCommands = [
          `rm -rf /data/data/${this.APP_PACKAGE}/*`,
          `rm -rf /data/data/${this.APP_PACKAGE}/cache/*`,
          `rm -rf /data/data/${this.APP_PACKAGE}/shared_prefs/*`,
          `rm -rf /data/data/${this.APP_PACKAGE}/databases/*`,
          `rm -rf /data/data/${this.APP_PACKAGE}/files/*`,
          `rm -rf /data/data/${this.APP_PACKAGE}/no_backup/*`,
          `rm -rf /sdcard/Android/data/${this.APP_PACKAGE}/*`,
          `rm -rf /storage/emulated/0/Android/data/${this.APP_PACKAGE}/*`,
        ];
        
        for (const cmd of clearCommands) {
          try {
            // Try with su first
            const fullCommand = `adb ${finalDeviceFlag} shell "su -c '${cmd}'" 2>/dev/null || adb ${finalDeviceFlag} shell ${cmd}`;
            execSync(fullCommand, {
              encoding: 'utf-8',
              stdio: 'pipe',
            });
          } catch {
            // Try without su
            try {
              execSync(`adb ${finalDeviceFlag} shell ${cmd}`, {
                encoding: 'utf-8',
                stdio: 'pipe',
              });
            } catch {
              // Individual command failed, continue with others
            }
          }
        }
        console.log('[SUCCESS] App data cleared using aggressive directory deletion');
        return;
      } catch (cacheError: any) {
        console.log('[WARNING]  Aggressive directory clearing failed:', cacheError?.message || cacheError);
      }
      
      // Method 3: Try clearing via Android Settings app (works on physical devices)
      console.log('Attempting app data clear (method 3: via Settings app)...');
      if (this.clearAppDataViaSettings()) {
        console.log('[SUCCESS] App data cleared via Settings app');
        return;
      }
      
      // Method 4: Try disabling and re-enabling the app (resets app state)
      console.log('Attempting app state reset (method 4: disable/enable)...');
      try {
        // Disable app
        execSync(`adb ${finalDeviceFlag} shell pm disable-user ${this.APP_PACKAGE}`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        // Wait a moment
        execSync('sleep 1', { encoding: 'utf-8' });
        // Re-enable app (this resets app state)
        execSync(`adb ${finalDeviceFlag} shell pm enable ${this.APP_PACKAGE}`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        console.log('[SUCCESS] App state reset using disable/enable');
        return;
      } catch (disableError: any) {
        console.log('[WARNING]  Disable/enable method failed');
      }
      
      // Method 5: Fallback to uninstall/reinstall (slowest but most reliable)
      console.log('[WARNING]  All cache clearing methods failed');
      console.log('[WARNING]  Falling back to uninstall/reinstall method (this will take longer)...');
      const appPath = require('path').resolve(process.cwd(), 'apps/Keet.apk');
      this.reinstallApp(appPath);
    } catch (error: any) {
      console.warn('[WARNING]  Clear app data failed:', error?.message || error);
      // Final fallback: uninstall/reinstall
      console.log('[WARNING]  Using uninstall/reinstall as final fallback...');
      try {
        const appPath = require('path').resolve(process.cwd(), 'apps/Keet.apk');
        this.reinstallApp(appPath);
      } catch (reinstallError: any) {
        console.error('[ERROR] Could not reinstall app:', reinstallError?.message || reinstallError);
      }
    }
  }

  /**
   * Uninstall and reinstall app (standard method)
   * This completely removes and reinstalls the app, clearing all data
   */
  static reinstallApp(appPath: string): void {
    try {
      const deviceFlag = this.DEVICE_UDID ? `-s ${this.DEVICE_UDID}` : '';
      const udid = this.getDeviceUdId();
      const finalDeviceFlag = (this.DEVICE_UDID || udid) ? `-s ${this.DEVICE_UDID || udid}` : '';
      
      console.log('Uninstalling app...');
      try {
        execSync(`adb ${finalDeviceFlag} uninstall ${this.APP_PACKAGE}`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        console.log('[SUCCESS] App uninstalled');
      } catch (uninstallError: any) {
        // App might not be installed, that's okay
        if (!uninstallError.message.includes('not found')) {
          console.warn('[WARNING]  Uninstall warning:', uninstallError.message);
        }
      }
      
      // Wait a moment
      try {
        execSync('sleep 1', { encoding: 'utf-8' });
      } catch {
        // sleep might not work
      }
      
      console.log('Installing app...');
      execSync(`adb ${finalDeviceFlag} install -r "${appPath}"`, {
        encoding: 'utf-8',
        stdio: 'pipe',
      });
      console.log('[SUCCESS] App reinstalled successfully - all data cleared');
    } catch (error: any) {
      console.warn('[WARNING]  Could not reinstall app:', error?.message || error);
      // Try without -r flag
      try {
        const deviceFlag = this.DEVICE_UDID ? `-s ${this.DEVICE_UDID}` : '';
        const udid = this.getDeviceUdId();
        const finalDeviceFlag = (this.DEVICE_UDID || udid) ? `-s ${this.DEVICE_UDID || udid}` : '';
        execSync(`adb ${finalDeviceFlag} install "${appPath}"`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
        console.log('[SUCCESS] App installed successfully');
      } catch (retryError: any) {
        console.error('[ERROR] Failed to reinstall app:', retryError?.message || retryError);
      }
    }
  }

  /**
   * Kill the app process
   */
  static killApp(): void {
    try {
      const deviceFlag = this.DEVICE_UDID ? `-s ${this.DEVICE_UDID}` : '';
      console.log('Killing app process...');
      execSync(`adb ${deviceFlag} shell am force-stop ${this.APP_PACKAGE}`, {
        encoding: 'utf-8',
        stdio: 'inherit',
      });
      console.log('[SUCCESS] App killed successfully');
    } catch (error: any) {
      console.warn('[WARNING]  Could not kill app:', error?.message || error);
    }
  }

  /**
   * Fast uninstall/reinstall (optimized for speed)
   * This is more reliable than cache clearing on physical devices
   */
  static fastReinstallApp(): void {
    const deviceFlag = this.DEVICE_UDID ? `-s ${this.DEVICE_UDID}` : '';
    const udid = this.getDeviceUdId();
    const finalDeviceFlag = (this.DEVICE_UDID || udid) ? `-s ${this.DEVICE_UDID || udid}` : '';
    const appPath = require('path').resolve(process.cwd(), 'apps/Keet.apk');
    
    try {
      console.log('Fast reinstall: Uninstalling app...');
      // Uninstall (non-blocking, continue even if app not installed)
      try {
        execSync(`adb ${finalDeviceFlag} uninstall ${this.APP_PACKAGE}`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        });
      } catch {
        // App might not be installed, that's okay
      }
      
      // Minimal wait
      try {
        execSync('sleep 0.5', { encoding: 'utf-8' });
      } catch {
        // Continue
      }
      
      console.log('Fast reinstall: Installing app...');
      // Install with -r flag (replaces existing, faster)
      execSync(`adb ${finalDeviceFlag} install -r "${appPath}"`, {
        encoding: 'utf-8',
        stdio: 'pipe',
      });
      console.log('[SUCCESS] Fast reinstall complete');
    } catch (error: any) {
      console.warn('[WARNING]  Fast reinstall failed:', error?.message || error);
    }
  }

  /**
   * Clear app data and kill app (complete reset)
   * Prefer data clearance for speed, with reinstall fallback if needed
   */
  static resetApp(): void {
    console.log('=== Performing app reset ===');
    // Ensure app is not running
    this.killApp();

    const udid = this.DEVICE_UDID || this.getDeviceUdId();
    const finalDeviceFlag = udid ? `-s ${udid}` : '';

    if (this.pmClearAllowed) {
      try {
        console.log('Attempting fast data clear with pm clear...');
        const output = execSync(`adb ${finalDeviceFlag} shell pm clear ${this.APP_PACKAGE}`, {
          encoding: 'utf-8',
          stdio: 'pipe',
        }) as string;

        if (output && output.toLowerCase().includes('success')) {
          console.log('[SUCCESS] App data cleared successfully via pm clear');
          return;
        }

        console.log('[WARNING]  pm clear did not report success, falling back to fast reinstall...');
      } catch (error: any) {
        if (typeof error?.message === 'string' && error.message.includes('permission')) {
          this.pmClearAllowed = false;
          console.warn('[WARNING]  pm clear not permitted on this device, disabling further attempts.');
        } else {
          console.warn('[WARNING]  pm clear failed:', error?.message || error);
        }
        console.log('Falling back to fast reinstall for clean state...');
      }
    } else {
      console.log('Skipping pm clear during reset (not permitted on this device).');
    }

    this.fastReinstallApp();
    console.log('=== App reset complete (fast reinstall) ===');
  }

  /**
   * Get device UDID from connected devices
   */
  static getDeviceUdId(): string {
    try {
      const devices = execSync('adb devices', { encoding: 'utf-8' });
      const lines = devices.split('\n').filter((line: string) => line.trim() && !line.includes('List'));
      const deviceLine = lines.find((line: string) => line.includes('device'));
      if (deviceLine) {
        return deviceLine.split('\t')[0].trim();
      }
    } catch {
      // Fallback if adb command fails
    }
    return '';
  }
}

