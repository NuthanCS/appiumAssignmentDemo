exports.config = {
    runner: 'local',
    specs: ['./test/features/*.feature'],

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'emulator-5556',  // Use ADB ID, not AVD name
        'appium:appPackage': 'com.android.settings',
        'appium:appActivity': '.Settings',
        'appium:noReset': true,
        'appium:autoGrantPermissions': true,
        // REMOVE platformVersion if you don't know exact version
        // 'appium:platformVersion': '14',
        'appium:newCommandTimeout': 300,
        'appium:systemPort': 8200  // Add unique port
    }],

    framework: 'cucumber',
    cucumberOpts: {
        require: ['./test/step-definitions/*.js'],
        timeout: 60000
    },

    services: [['appium', {
        command: 'appium',
        args: {
            relaxedSecurity: true,
            allowInsecure: ['chromedriver_autodownload']
        }
    }]],

    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3
};