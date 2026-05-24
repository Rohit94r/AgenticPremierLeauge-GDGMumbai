(function() {
    window._POSTHOG_REMOTE_CONFIG = window._POSTHOG_REMOTE_CONFIG || {};
    window._POSTHOG_REMOTE_CONFIG['phc_qh8L3NKZ4JP6pOLRnuF3UkkUVjmktWW1mR8WfiIvWyi'] = {
        config: {
            "analytics": {
                "endpoint": "/i/v0/e/"
            },
            "autocaptureExceptions": false,
            "autocapture_opt_out": false,
            "captureDeadClicks": false,
            "capturePerformance": {
                "network_timing": true,
                "web_vitals": false,
                "web_vitals_allowed_metrics": null
            },
            "conversations": false,
            "defaultIdentifiedOnly": true,
            "elementsChainAsString": true,
            "errorTracking": {
                "autocaptureExceptions": false,
                "suppressionRules": []
            },
            "hasFeatureFlags": true,
            "heatmaps": false,
            "logs": {
                "captureConsoleLogs": false
            },
            "productTours": false,
            "sdkVersion": {
                "requested": "1"
            },
            "sessionRecording": {
                "canvasFps": null,
                "canvasQuality": null,
                "consoleLogRecordingEnabled": true,
                "endpoint": "/s/",
                "eventTriggers": [],
                "linkedFlag": null,
                "masking": null,
                "minimumDurationMilliseconds": null,
                "networkPayloadCapture": null,
                "recordCanvas": false,
                "recorderVersion": "v2",
                "sampleRate": null,
                "scriptConfig": {
                    "script": "posthog-recorder"
                },
                "triggerMatchType": null,
                "urlBlocklist": [],
                "urlTriggers": [],
                "version": 1
            },
            "supportedCompression": ["gzip", "gzip-js"],
            "surveys": [{
                "appearance": {
                    "backgroundColor": "#eeeded",
                    "borderColor": "#c9c6c6",
                    "borderRadius": "10px",
                    "boxPadding": "20px 24px",
                    "boxShadow": "0 4px 12px rgba(0, 0, 0, 0.15)",
                    "disabledButtonOpacity": "0.6",
                    "displayThankYouMessage": true,
                    "fontFamily": "inherit",
                    "inputBackground": "white",
                    "maxWidth": "300px",
                    "placeholder": "Start typing...",
                    "position": "right",
                    "ratingButtonActiveColor": "black",
                    "ratingButtonColor": "white",
                    "shuffleQuestions": false,
                    "submitButtonColor": "black",
                    "submitButtonTextColor": "white",
                    "textSubtleColor": "#939393",
                    "thankYouMessageDescription": "",
                    "thankYouMessageHeader": "Thank you for your feedback!",
                    "whiteLabel": true,
                    "zIndex": "2147482647"
                },
                "base_language": "en",
                "conditions": {
                    "url": "\\bhttps?:\\/\\/app\\.greptile\\.com(?!.*signup)\\b\\S*",
                    "urlMatchType": "regex"
                },
                "current_iteration": null,
                "current_iteration_start_date": null,
                "enable_partial_responses": true,
                "end_date": "2025-09-29T17:04:27.644000Z",
                "id": "01989af2-ca66-0000-b750-5d451b46fdec",
                "internal_targeting_flag_key": "survey-targeting-a0bb2ac815-custom",
                "name": "Open feedback",
                "questions": [{
                    "buttonText": "Submit",
                    "choices": ["Very disappointed ", "Somewhat disappointed ", "Not disappointed "],
                    "description": "",
                    "descriptionContentType": "text",
                    "id": "6b8b5032-efbb-4e39-b09b-120fe3a85815",
                    "question": "How would you feel if you could no longer use Greptile?",
                    "skipSubmitButton": true,
                    "type": "single_choice"
                }, {
                    "buttonText": "Submit",
                    "description": "",
                    "descriptionContentType": "text",
                    "display": "number",
                    "id": "adfdfcc4-3bdb-4315-be59-fddd1c719c22",
                    "lowerBoundLabel": "Unhelpful",
                    "question": "How helpful are Greptile's comments?",
                    "scale": 5,
                    "skipSubmitButton": true,
                    "type": "rating",
                    "upperBoundLabel": "Very Helpful"
                }, {
                    "buttonText": "Submit",
                    "description": "",
                    "descriptionContentType": "text",
                    "display": "number",
                    "id": "0ec8739b-79fa-4d3a-bbbe-1ea065190267",
                    "lowerBoundLabel": "Not Noisy",
                    "question": "How noisy is Greptile?",
                    "scale": 5,
                    "skipSubmitButton": true,
                    "type": "rating",
                    "upperBoundLabel": "Very Noisy"
                }, {
                    "buttonText": "Submit",
                    "description": "",
                    "descriptionContentType": "text",
                    "id": "25a6c768-452e-4af7-a01f-3fcde4534165",
                    "optional": true,
                    "question": "What is the main benefit you receive from Greptile?",
                    "type": "open"
                }, {
                    "buttonText": "Submit",
                    "description": "",
                    "descriptionContentType": "text",
                    "id": "0d0a2396-1e9f-4645-b3b3-61c7b6950b28",
                    "optional": true,
                    "question": "How can we improve Greptile for you?",
                    "type": "open"
                }],
                "schedule": "once",
                "start_date": "2025-08-11T21:50:05.805000Z",
                "targeting_flag_key": "survey-targeting-791fbfc5cd",
                "type": "popover"
            }, {
                "appearance": {
                    "backgroundColor": "#eeeded",
                    "borderColor": "#c9c6c6",
                    "displayThankYouMessage": true,
                    "placeholder": "Start typing...",
                    "position": "right",
                    "ratingButtonActiveColor": "black",
                    "ratingButtonColor": "white",
                    "submitButtonColor": "black",
                    "thankYouMessageHeader": "Thank you for your feedback!",
                    "whiteLabel": false
                },
                "base_language": "en",
                "conditions": null,
                "current_iteration": null,
                "current_iteration_start_date": null,
                "enable_partial_responses": false,
                "end_date": null,
                "id": "018ee3fc-c1b2-0000-b561-2df2f174d948",
                "name": "Onboarding",
                "questions": [{
                    "buttonText": "Submit",
                    "choices": ["Yes", "No"],
                    "description": "",
                    "id": "39c7de6d-cca3-4c02-9dfc-dea3bb08caf3",
                    "question": "Are you using Greptile for work?",
                    "type": "single_choice"
                }, {
                    "buttonText": "Submit",
                    "choices": [],
                    "description": "",
                    "id": "28108dab-6654-4446-9d28-4f4988c05916",
                    "question": "Why did you sign up for Greptile today?",
                    "type": "open"
                }],
                "schedule": "once",
                "start_date": null,
                "type": "api"
            }, {
                "appearance": {
                    "backgroundColor": "#121212",
                    "borderColor": "#121212",
                    "displayThankYouMessage": true,
                    "placeholder": "Start typing...",
                    "position": "right",
                    "ratingButtonActiveColor": "black",
                    "ratingButtonColor": "white",
                    "submitButtonColor": "121212",
                    "thankYouMessageHeader": "Thank you for your feedback!",
                    "whiteLabel": true
                },
                "base_language": "en",
                "conditions": {
                    "url": ""
                },
                "current_iteration": null,
                "current_iteration_start_date": null,
                "enable_partial_responses": false,
                "end_date": "2024-05-16T20:54:34.096000Z",
                "id": "018ed980-7619-0000-0b07-dd8029d9a88e",
                "name": "Product-market fit (PMF)",
                "questions": [{
                    "choices": ["Not disappointed", "Somewhat disappointed", "Very disappointed"],
                    "description": "",
                    "id": "1d93d5c7-a9e7-46dd-9d08-95d7948d24b5",
                    "question": "How would you feel if you could no longer use Greptile?",
                    "type": "single_choice"
                }],
                "schedule": "once",
                "start_date": "2024-04-13T22:07:49.700000Z",
                "targeting_flag_key": "survey-targeting-product-market-fit-pmf",
                "type": "popover"
            }, {
                "appearance": {
                    "backgroundColor": "#eeeded",
                    "borderColor": "#c9c6c6",
                    "displayThankYouMessage": true,
                    "placeholder": "Start typing...",
                    "position": "right",
                    "ratingButtonActiveColor": "black",
                    "ratingButtonColor": "white",
                    "submitButtonColor": "black",
                    "submitButtonText": "Submit",
                    "thankYouMessageHeader": "Thank you for your feedback!",
                    "whiteLabel": false
                },
                "base_language": "en",
                "conditions": null,
                "current_iteration": null,
                "current_iteration_start_date": null,
                "enable_partial_responses": false,
                "end_date": null,
                "id": "018bcf2f-aa47-0000-b0f6-25eda55a405d",
                "name": "Onboard AI Impact",
                "questions": [{
                    "description": "",
                    "display": "emoji",
                    "id": "bb9680e8-5568-4e87-921d-8a70b1e734f1",
                    "lowerBoundLabel": "Not Sad",
                    "question": "If Onboard AI were to disappear tomorrow, how sad would you be?",
                    "scale": 10,
                    "type": "rating",
                    "upperBoundLabel": "Very Sad"
                }],
                "schedule": "once",
                "start_date": null,
                "type": "api"
            }],
            "token": "phc_qh8L3NKZ4JP6pOLRnuF3UkkUVjmktWW1mR8WfiIvWyi"
        },
        siteApps: []
    }
})();