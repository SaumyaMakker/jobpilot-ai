function extractJobDescription() {
    const selectors = [
        '.jobs-description-content__text',
        '.dang-inner-html'
    ];

    for (const selector of selectors) {
        const element = document.querySelector(selector);

        if (element) {
            return element.innerText;
        }
    }

    return "No job description found";
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'GET_JOB_DESCRIPTION') {
        sendResponse({
            success: true,
            data: extractJobDescription()
        });
    }
});