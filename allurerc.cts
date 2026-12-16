const defineConfig: typeof import("allure").defineConfig = (config) => config;

/* Documentation: https://allurereport.org/docs/v3/configure/#configure-allure-report-3 */
module.exports = defineConfig({
    /* https://allurereport.org/docs/v3/configure/#name 
    Name of the report */
    name: "SauceDemo Allure Test Report",

    /* https://allurereport.org/docs/v3/configure/#output
    Specifies where the output of allure generate goes. */
    output: "./allure-report",

    /* https://allurereport.org/docs/v3/configure/#resultsdir
    Specifies where the output of the test suite is. Defaults to ./allure-results if not specified. */
    resultsDir: "./allure-results",

    /* https://allurereport.org/docs/v3/configure/#open
    Starts a local static file server and opens the report in the default browser. Thus, allure open command is not needed. */
    // open: !process.env.CI,

    /* https://allurereport.org/docs/v3/configure/#historypath
    Specifies location of history file. Used to store test results of previous runs. Will add new results everytime allure generate command is run. */
    historyPath: "./history.jsonl",

    /* https://allurereport.org/docs/v3/configure/#historylimit
    Caps how many past runs are considered. With historyPath (local history file), this prunes the file: when it exceeds this count, the oldest entries are dropped. */
    historyLimit: 20,

    /* https://allurereport.org/docs/v3/configure/#groupby */
    // TODO: Revisit this after making some test cases.


    /* https://allurereport.org/docs/v3/configure/#defaultlabels
    Default labels for test cases. */
    defaultLabels: {
        "severity": "normal",
        "owner": "unassigned",
        "epic": "Unassigned to an Epic",
        "feature": "Unassigned to a Feature",
        "story": "Unassigned to a Story",
        "tags": ["no tags"]
    },

    /* https://allurereport.org/docs/v3/configure/#_8-plugin-configuration */
    plugins: {
        awesome: {
            enabled: true,
            /* https://allurereport.org/docs/v3/configure/#common-options */
            options: {
                reportName: "SauceDemo Awesome Test Report",
                layout: "split",
                groupBy: ["epic", "feature", "story"],
                singleFile: false,
            },
        },
        dashboard: {
            enabled: true,
            /* https://allurereport.org/docs/v3/configure/#dashboard-plugin */
            options: {
                reportName: "SauceDemo Dashboard Test Report",
                groupBy: ["epic", "feature", "story"],
            },
        },
        allure2: {
            enabled: true,
            /* https://allurereport.org/docs/v3/configure/#allure2-plugin */
            options: {
                reportName: "SauceDemo Allure2 Test Report",
                groupBy: ["epic", "feature", "story"],
                singleFile: false,
            },
        },
        classic: {
            enabled: true,
            /* https://allurereport.org/docs/v3/configure/#classic-plugin */
            options: {
                reportName: "SauceDemo Classic Test Report",
                groupBy: ["epic", "feature", "story"],
                singleFile: false,
            },
        },
        csv: {
            enabled: true,
            /* https://allurereport.org/docs/v3/configure/#csv-plugin */
            options: {
                fileName: "SauceDemo CSV Test Report.csv",
            },
        },
        log: {
            enabled: false,
            /* https://allurereport.org/docs/v3/configure/#log-plugin */
            options: {
                groupBy: ["epic", "feature", "story"],
            },
        },
        // mail: {
        //     enabled: false,
        //     options: {
        //         /* https://allurereport.org/docs/v3/configure/#mail-plugin */
        //         title: "SauceDemo Mail Test Report",
        //         filename: "SauceDemo-Mail-Test-Report.html",
        //     },
        // },
    }
});