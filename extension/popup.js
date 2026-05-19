document
.getElementById('generateBtn')
.addEventListener('click', async () => {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    const response =
        await chrome.tabs.sendMessage(
            tab.id,
            {
                type: 'GET_JOB_DESCRIPTION'
            }
        );

    const jobDescription = response.data;

    const apiResponse = await fetch(
        'http://localhost:5000/api/generate-cover-letter',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                jobDescription,
                resumeText: 'Java Spring Boot Developer'
            })
        }
    );

    const result = await apiResponse.json();

    document.getElementById('result').value =
        result.coverLetter;
});